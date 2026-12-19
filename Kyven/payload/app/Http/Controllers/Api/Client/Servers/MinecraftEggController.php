<?php
namespace Pterodactyl\Http\Controllers\Api\Client\Servers;
use Pterodactyl\Http\Controllers\Api\Client\ClientApiController;use Pterodactyl\Http\Requests\Api\Client\Servers\GetServerRequest;use Pterodactyl\Models\{Server,Egg,ServerVariable};use Pterodactyl\Services\Minecraft\MinecraftAccess;use Illuminate\Support\Facades\{Cache,DB,Validator};use Pterodactyl\Repositories\Wings\{DaemonFileRepository,DaemonServerRepository};use Pterodactyl\Facades\Activity;
class MinecraftEggController extends ClientApiController {
 private function eggs(){return Egg::whereHas('nest',fn($q)=>$q->where('name','like','%Minecraft%'))->get();}
 private function owner(GetServerRequest $r,Server $s):void {MinecraftAccess::requireMinecraft($s);abort_unless($r->user()->root_admin||$r->user()->id===$s->owner_id,403,'Only the owner can reset this server.');foreach(['startup.update','settings.reinstall','file.delete']as$p)abort_unless($r->user()->can($p,$s),403,'Missing permission: '.$p);}
 public function index(GetServerRequest $r,Server $s):array{$this->owner($r,$s);return ['current'=>$s->egg_id,'eggs'=>$this->eggs()->map(fn($e)=>['id'=>$e->id,'name'=>$e->name,'icon'=>$e->icon_image?url($e->icon_image):'/assets/eggs/minecraft_icon_new.png'])->all()];}
 public function reset(GetServerRequest $r,Server $s):array{
  $this->owner($r,$s);$v=$r->validate(['egg_id'=>'required|integer','confirm_name'=>'required|string','delete_all_data'=>'required|accepted']);abort_unless(hash_equals($s->name,$v['confirm_name']),422,'Type the exact server name to confirm the reset.');$egg=$this->eggs()->firstWhere('id',(int)$v['egg_id']);abort_unless($egg,422,'Choose a Minecraft Egg.');
  $environment=[];$rules=[];foreach($egg->variables as$variable){$environment[$variable->env_variable]=$variable->default_value;$rules[$variable->env_variable]=$variable->rules;}Validator::make($environment,$rules)->validate();$image=array_values($egg->docker_images)[0]??null;abort_unless($image,422,'Egg has no runtime image.');
  $lock=Cache::lock('kyven-runtime:'.$s->uuid,1200);abort_unless($lock->get(),409,'Another runtime operation is in progress.');try{
   abort_unless($s->status===null,409,'Wait for installation to finish and ensure the server is not suspended.');
   app(\Pterodactyl\Services\Customization\ServerCustomization::class)->offline($s);$f=app(DaemonFileRepository::class)->setServer($s);$names=array_values(array_map(fn($e)=>$e['name'],$f->getDirectory('/')));
   Activity::event('server:minecraft.egg-reset.requested')->property(['old_egg'=>$s->egg_id,'new_egg'=>$egg->id,'delete_all_data'=>true])->log();
   // The owner explicitly confirmed full deletion; no files are touched by GET or preview.
   if($names)$f->deleteFiles('/',$names);
   DB::transaction(function()use($s,$egg,$image,$environment){$s->forceFill(['egg_id'=>$egg->id,'nest_id'=>$egg->nest_id,'startup'=>$egg->startup,'image'=>$image,'skip_scripts'=>false])->saveOrFail();ServerVariable::where('server_id',$s->id)->delete();foreach($egg->variables as$v)ServerVariable::create(['server_id'=>$s->id,'variable_id'=>$v->id,'variable_value'=>$environment[$v->env_variable]]);});
   app(\Pterodactyl\Contracts\Repository\SettingsRepositoryInterface::class)->set('settings::mc-installed:'.$s->uuid,'{}');Cache::forget('mc-installed:'.$s->uuid);
   app(DaemonServerRepository::class)->setServer($s->fresh())->sync();app(\Pterodactyl\Services\Servers\ReinstallServerService::class)->handle($s->fresh());
   return ['message'=>'Old server files deleted. New Egg installation has started. Review startup settings and accept the Minecraft EULA before starting.'];
  }finally{$lock->release();}
 }
}
