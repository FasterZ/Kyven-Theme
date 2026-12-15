<?php
namespace Pterodactyl\Http\Controllers\Api\Client\Servers;
use Pterodactyl\Http\Controllers\Api\Client\ClientApiController;
use Pterodactyl\Http\Requests\Api\Client\Servers\GetServerRequest;
use Pterodactyl\Models\Server;
use Pterodactyl\Services\Minecraft\{MinecraftAccess,UtilsBridge};
use Pterodactyl\Repositories\Wings\DaemonFileRepository;
use Pterodactyl\Facades\Activity;
class MinecraftUtilsController extends ClientApiController {
 private function allow(GetServerRequest $r,Server $s,string $p):void{MinecraftAccess::requireMinecraft($s);abort_unless($r->user()->can($p,$s),403,'Missing permission: '.$p);}
 private function uuid(string $uuid):string{abort_unless(preg_match('/\A[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\z/',$uuid),422,'Invalid UUID.');return $uuid;}
 public function state(GetServerRequest $r,Server $s):array{$this->allow($r,$s,'file.read-content');$state=app(UtilsBridge::class)->state($s);return ['live'=>$state!==null,'state'=>$state,'bridge_supported'=>MinecraftAccess::capabilities($s)['plugins']];}
 public function install(GetServerRequest $r,Server $s):array{foreach(['file.create','file.update']as$p)$this->allow($r,$s,$p);$result=app(UtilsBridge::class)->install($s);Activity::event('server:minecraft.bridge.install')->log();return $result;}
 public function action(GetServerRequest $r,Server $s,string $uuid):array {
  $this->allow($r,$s,'file.read-content');$this->allow($r,$s,'control.console');$uuid=$this->uuid($uuid);
  $v=$r->validate(['action'=>'required|in:heal,kill,feed,starve,op,whitelist,ban,gamemode,xp,teleport,map,inventory,ender','value'=>'nullable','world'=>'nullable|uuid','x'=>'nullable|numeric|between:-29999984,29999984','y'=>'nullable|numeric|between:-64,320','z'=>'nullable|numeric|between:-29999984,29999984','confirm'=>'sometimes|boolean']);
  $action=$v['action'];$command='kyvenutils '.$action.' '.$uuid;
  if(in_array($action,['kill','starve'],true)||($action==='ban'&&$r->boolean('value')))abort_unless($r->boolean('confirm'),422,'Confirm this action first.');
  if(in_array($action,['op','whitelist','ban'],true)){abort_unless(is_bool($r->input('value')),422,'A boolean value is required.');$command.=' '.($r->boolean('value')?'true':'false');}
  elseif(in_array($action,['inventory','ender'],true)){$d=$r->validate(['slot'=>'required|integer|min:0|max:'.($action==='ender'?'26':'40'),'item'=>'required|string|regex:/\Aminecraft:[a-z0-9_]+\z/','count'=>'required|integer|min:0|max:64']);$command.=' '.$d['slot'].' '.$d['item'].' '.$d['count'];}
  elseif($action==='gamemode'){abort_unless(in_array($v['value']??'', ['survival','creative','adventure','spectator'],true),422,'Invalid game mode.');$command.=' '.$v['value'];}
  elseif($action==='xp'){$r->validate(['value'=>'required|integer|min:0|max:100000']);$command.=' '.(int)$v['value'];}
  elseif($action==='teleport'){$r->validate(['world'=>'required|uuid','x'=>'required|numeric','y'=>'required|numeric','z'=>'required|numeric']);$command.=' '.$v['world'].' '.(float)$v['x'].' '.(float)$v['y'].' '.(float)$v['z'];}
  app(UtilsBridge::class)->command($s,$command);Activity::event('server:minecraft.player.action')->property(['action'=>$action,'uuid'=>$uuid])->log();return ['message'=>'Action sent. Live data refreshes within 5 seconds.'];
 }
 public function map(GetServerRequest $r,Server $s,string $uuid):array{
  $this->allow($r,$s,'file.read-content');$uuid=$this->uuid($uuid);$f=app(DaemonFileRepository::class)->setServer($s);try{$meta=json_decode($f->getContent(UtilsBridge::ROOT.'/maps/'.$uuid.'.json',262144),true);$png=$f->getContent(UtilsBridge::ROOT.'/maps/'.$uuid.'.png',1048576);abort_unless(str_starts_with($png,"\x89PNG"),422,'Invalid map image.');return ['available'=>true,'metadata'=>$meta,'image'=>'data:image/png;base64,'.base64_encode($png)];}catch(\Throwable $e){return ['available'=>false];}
 }
 public function worldMap(GetServerRequest $r,Server $s):array{
  $this->allow($r,$s,'file.read-content');$this->allow($r,$s,'control.console');$v=$r->validate(['world'=>'required|uuid','x'=>'required|integer|between:-29999984,29999984','z'=>'required|integer|between:-29999984,29999984']);app(UtilsBridge::class)->command($s,'kyvenutils mapworld '.$v['world'].' '.$v['x'].' '.$v['z']);return ['message'=>'Map queued. Only loaded chunks are rendered; unloaded areas remain blank.'];
 }
 public function worlds(GetServerRequest $r,Server $s):array{
  $this->allow($r,$s,'file.read');$f=app(DaemonFileRepository::class)->setServer($s);$worlds=[];foreach($f->getDirectory('/') as $entry){if(!($entry['directory']??false))continue;$name=$entry['name'];if(!preg_match('/\A[A-Za-z0-9 _.-]{1,100}\z/',$name)||str_contains($name,'..'))continue;try{$entries=collect($f->getDirectory('/'.$name));if($entries->contains('name','level.dat'))$worlds[]=['name'=>$name,'path'=>'/'.$name];}catch(\Throwable $e){}}
  return ['worlds'=>$worlds];
 }
 public function deletePlayer(GetServerRequest $r,Server $s,string $uuid):array{
  foreach(['file.read-content','file.delete']as$p)$this->allow($r,$s,$p);$uuid=$this->uuid($uuid);$v=$r->validate(['confirm_uuid'=>'required|string']);abort_unless($v['confirm_uuid']===$uuid,422,'Type the complete player UUID to confirm.');
  app(\Pterodactyl\Services\Customization\ServerCustomization::class)->offline($s);$f=app(DaemonFileRepository::class)->setServer($s);$props=$f->getContent('/server.properties',65536);$world='world';if(preg_match('/^level-name=(.+)$/m',$props,$m))$world=trim($m[1]);abort_unless(preg_match('~\A[A-Za-z0-9 _/-]{1,100}\z~',$world)&&!str_contains($world,'..'),422,'Unsupported world path.');
  $rootEntries=collect($f->getDirectory('/'.$world));$directories=[];
  foreach(['playerdata'=>'dat','stats'=>'json','advancements'=>'json']as$dir=>$ext)if(($rootEntries->firstWhere('name',$dir)['directory']??false))$directories[$dir]=$ext;
  if(($rootEntries->firstWhere('name','players')['directory']??false)){$modern=collect($f->getDirectory('/'.$world.'/players'));foreach(['data'=>'dat','stats'=>'json','advancements'=>'json']as$dir=>$ext)if(($modern->firstWhere('name',$dir)['directory']??false))$directories['players/'.$dir]=$ext;}
  $removed=[];foreach($directories as$dir=>$ext){$path='/'.$world.'/'.$dir;$entry=collect($f->getDirectory($path))->firstWhere('name',$uuid.'.'.$ext);if($entry){$f->deleteFiles($path,[$uuid.'.'.$ext]);$removed[]=$path.'/'.$uuid.'.'.$ext;}}
  Activity::event('server:minecraft.player.reset')->property('uuid',$uuid)->log();return ['removed'=>$removed,'message'=>'Player world data removed. Operator, ban and whitelist files were preserved.'];
 }
}
