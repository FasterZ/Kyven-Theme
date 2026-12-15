<?php
namespace Pterodactyl\Http\Controllers\Api\Client\Servers;
use Pterodactyl\Http\Controllers\Api\Client\ClientApiController;
use Pterodactyl\Http\Requests\Api\Client\Servers\GetServerRequest;
use Pterodactyl\Models\{Server,Egg};
use Pterodactyl\Services\Customization\{ServerCustomization,GitHubImport};
use Pterodactyl\Contracts\Repository\SettingsRepositoryInterface;
use Illuminate\Support\Facades\Cache;
use Pterodactyl\Facades\Activity;
class CustomizationController extends ClientApiController
{
    private function allow(GetServerRequest $r,Server $s,string $p):void{abort_unless($r->user()->can($p,$s),403,'You do not have permission for this action.');}
    public function index(GetServerRequest $r,Server $s):array {
        return ['runtime_enabled'=>app(ServerCustomization::class)->eligible($s),'egg_id'=>$s->egg_id,'eggs'=>Egg::whereIn('id',ServerCustomization::EGGS)->get(['id','name'])->toArray(),
            'icon_url'=>ServerCustomization::artwork($s,'icon')?url(ServerCustomization::artwork($s,'icon')):null,'banner_url'=>ServerCustomization::artwork($s,'banner')?url(ServerCustomization::artwork($s,'banner')):null,
            'can_switch'=>($r->user()->root_admin||$r->user()->id===$s->owner_id)&&$r->user()->can('startup.update',$s)&&$r->user()->can('settings.reinstall',$s)];
    }
    public function artwork(GetServerRequest $r,Server $s):array {
        $this->allow($r,$s,'settings.rename');$r->validate(['kind'=>'required|in:icon,banner','image'=>'required_without:reset|image|mimes:png,jpg,jpeg,webp|max:5120','reset'=>'sometimes|boolean']);
        $kind=$r->input('kind');$settings=app(SettingsRepositoryInterface::class);$key='settings::server-art:'.$s->uuid;
        $lock=Cache::lock('kyven-art:'.$s->uuid,15);abort_unless($lock->get(),409,'Another image upload is in progress.');
        try {$saved=json_decode($settings->get($key,'{}'),true)?:[];$old=$saved[$kind]??null;
            if($r->boolean('reset')){unset($saved[$kind]);}else{
                $f=$r->file('image');abort_unless($f,422,'Select an image.');$size=getimagesize($f->getRealPath());abort_unless($size&&$size[0]*$size[1]<=8388608,422,'Image must be under 8 megapixels.');
                $img=imagecreatefromstring(file_get_contents($f->getRealPath()));abort_unless($img,422,'Invalid image.');
                $dir=public_path('assets/server-art');if(!is_dir($dir))mkdir($dir,0755,true);
                $name=$s->uuid.'-'.$kind.'-'.bin2hex(random_bytes(8)).'.png';imagealphablending($img,false);imagesavealpha($img,true);$ok=imagepng($img,$dir.'/'.$name);imagedestroy($img);abort_unless($ok,500,'Image could not be saved.');$saved[$kind]='/assets/server-art/'.$name;
            }
            $settings->set($key,json_encode($saved));if($old&&str_starts_with($old,'/assets/server-art/'.$s->uuid.'-'))@unlink(public_path(ltrim($old,'/')));
        }finally{$lock->release();}
        Activity::event('server:settings.artwork')->property('kind',$kind)->log();return $this->index($r,$s);
    }
    public function egg(GetServerRequest $r,Server $s):array {
        abort_unless($r->user()->root_admin||$r->user()->id===$s->owner_id,403,'Only the server owner can switch Eggs.');foreach(['startup.update','settings.reinstall'] as $p)$this->allow($r,$s,$p);
        $r->validate(['egg_id'=>'required|integer|in:15,16','confirm'=>'accepted']);app(ServerCustomization::class)->switchEgg($s,(int)$r->input('egg_id'));
        Activity::event('server:startup.egg')->property('egg_id',(int)$r->input('egg_id'))->log();return ['message'=>'Egg changed. Review the Startup variables before starting the server.'];
    }
    public function github(GetServerRequest $r,Server $s):array {
        abort_unless(app(ServerCustomization::class)->eligible($s),403,'GitHub import is only available for Node.js and Python Eggs.');foreach(['file.create','file.update','file.archive'] as $p)$this->allow($r,$s,$p);
        $r->validate(['url'=>'required|string|max:300','branch'=>'nullable|string|max:200|regex:/\A[A-Za-z0-9._\/-]+\z/']);
        $result=app(GitHubImport::class)->install($s,$r->input('url'),$r->input('branch')??'');Activity::event('server:files.github-import')->property('repository',$result['repository'])->log();return $result;
    }
}
