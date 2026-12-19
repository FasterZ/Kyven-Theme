<?php
namespace Pterodactyl\Http\Controllers\Api\Client\Servers;
use Pterodactyl\Models\Server;
use Pterodactyl\Facades\Activity;
use Pterodactyl\Http\Controllers\Api\Client\ClientApiController;
use Pterodactyl\Http\Requests\Api\Client\Servers\GetServerRequest;
use Pterodactyl\Repositories\Wings\DaemonFileRepository;
use Pterodactyl\Repositories\Wings\DaemonServerRepository;
use Pterodactyl\Services\Helpers\MinecraftStatusService;
use Pterodactyl\Services\Minecraft\{CatalogService,MinecraftAccess,PlayerNbt};
use Illuminate\Support\Facades\Cache;

class MinecraftController extends ClientApiController
{
    public function __construct(private CatalogService $catalog, private DaemonFileRepository $files, private DaemonServerRepository $daemon) { parent::__construct(); }
    private function permission(GetServerRequest $r,Server $s,string $permission): void { abort_unless($r->user()->can($permission,$s),403,'You do not have permission for this action.'); }
    public function options(GetServerRequest $r,Server $s): array
    {
        abort_unless(MinecraftAccess::capabilities($s)['options'],403,'Options are available for Minecraft Java game servers.');
        $this->permission($r,$s,'file.read-content');
        $text=$this->files->setServer($s)->getContent('/server.properties',262144);
        return app(\Pterodactyl\Services\Minecraft\PropertiesOptions::class)->read($text);
    }
    public function saveOptions(GetServerRequest $r,Server $s): array
    {
        abort_unless(MinecraftAccess::capabilities($s)['options'],403,'Options are available for Minecraft Java game servers.');
        foreach(['file.read-content','file.update','file.create'] as $permission)$this->permission($r,$s,$permission);
        $rules=['revision'=>'required|string|size:64','options'=>'required|array|min:1'];
        foreach(['max-players'=>'integer|min:1|max:100000','gamemode'=>'in:survival,creative,adventure,spectator','difficulty'=>'in:peaceful,easy,normal,hard','spawn-protection'=>'integer|min:0|max:100000','view-distance'=>'integer|min:2|max:32','simulation-distance'=>'integer|min:2|max:32','resource-pack'=>'nullable|string|max:2048','resource-pack-prompt'=>'nullable|string|max:256','motd'=>'nullable|string|max:500'] as $key=>$rule)$rules['options.'.$key]='sometimes|'.$rule;
        foreach(['white-list','online-mode','allow-flight','force-gamemode','require-resource-pack','pvp'] as $key)$rules['options.'.$key]='sometimes|boolean';
        $raw=$r->input('options');abort_unless(is_array($raw),422,'Options must be an object.');abort_if(count(array_diff(array_keys($raw),array_keys(\Pterodactyl\Services\Minecraft\PropertiesOptions::DEFAULTS)))>0,422,'Unknown server option.');
        $v=$r->validate($rules);$changes=$v['options']??[];abort_unless(count($changes)>0,422,'Choose at least one supported option.');
        abort_if(count(array_diff(array_keys($changes),array_keys(\Pterodactyl\Services\Minecraft\PropertiesOptions::DEFAULTS)))>0,422,'Unknown server option.');
        foreach($changes as $key=>&$value){$default=\Pterodactyl\Services\Minecraft\PropertiesOptions::DEFAULTS[$key];$value=is_bool($default)?(bool)$value:(is_int($default)?(int)$value:(string)($value??''));if(is_string($value))abort_if(preg_match('/[\r\n\x00]/',$value),422,'Use a single line for text options.');}unset($value);
        if(!empty($changes['resource-pack']))abort_unless(filter_var($changes['resource-pack'],FILTER_VALIDATE_URL) && in_array(parse_url($changes['resource-pack'],PHP_URL_SCHEME),['https','http'],true),422,'Use a valid HTTP or HTTPS resource-pack URL.');
        $lock=Cache::lock('mc-properties:'.$s->uuid,30);abort_unless($lock->get(),409,'Options are currently being saved. Try again.');
        try {
            $repo=$this->files->setServer($s);$text=$repo->getContent('/server.properties',262144);
            abort_unless(hash_equals(hash('sha256',$text),$v['revision']),409,'server.properties changed since you opened this page. Reload options before saving.');
            $backup='/server.properties.kyven-'.gmdate('Ymd-His').'-'.bin2hex(random_bytes(3)).'.bak';$repo->putContent($backup,$text);
            $updated=app(\Pterodactyl\Services\Minecraft\PropertiesOptions::class)->update($text,$changes);$repo->putContent('/server.properties',$updated);
            Activity::event('server:minecraft.options.update')->subject($s)->property('keys',array_keys($changes))->property('backup',$backup)->log();
            return array_merge(app(\Pterodactyl\Services\Minecraft\PropertiesOptions::class)->read($updated),['backup'=>$backup,'restart_required'=>true]);
        } finally {$lock->release();}
    }
    public function versions(GetServerRequest $r,Server $s): array { MinecraftAccess::requireMinecraft($s);$v=$r->validate(['software'=>'required|in:paper,purpur,vanilla,fabric']);return ['versions'=>$this->catalog->softwareVersions($v['software'])]; }
    public function installedSoftware(GetServerRequest $r,Server $s): array {MinecraftAccess::requireMinecraft($s);return ['installed'=>app(\Pterodactyl\Services\Minecraft\SoftwareInstallation::class)->installed($s),'running'=>app(MinecraftStatusService::class)->query($s)];}
    public function gameVersions(GetServerRequest $r,Server $s): array { MinecraftAccess::requireMinecraft($s);return ['versions'=>$this->catalog->softwareVersions('vanilla')]; }
    public function softwareDownload(GetServerRequest $r,Server $s): array
    {
        MinecraftAccess::requireMinecraft($s);$this->permission($r,$s,'file.create');$this->permission($r,$s,'file.read');
        $v=$r->validate(['software'=>'required|in:paper,purpur,vanilla,fabric','version'=>'required|string|max:32|regex:/^[a-zA-Z0-9.\-_]+$/']);
        $download=$this->catalog->resolveSoftware($v['software'],$v['version']);$this->catalog->allowUrl($download['url']);
        foreach(['file.update','startup.update'] as $permission)$this->permission($r,$s,$permission);
        $result=app(\Pterodactyl\Services\Minecraft\SoftwareInstallation::class)->install($s,$v['software'],$download);
        Activity::event('server:minecraft.software.install')->subject($s)->property('software',$v['software'])->property('version',$v['version'])->log();return $result;
    }
    public function pluginSearch(GetServerRequest $r,Server $s): array
    {
        MinecraftAccess::requirePlugins($s);
        $v=$r->validate(['query'=>'nullable|string|max:100','game_version'=>'required|string|max:32|regex:/^[a-zA-Z0-9.\-_]+$/','offset'=>'nullable|integer|min:0|max:10000','provider'=>'nullable|in:modrinth,hangar']);
        $provider=$v['provider']??'modrinth';$loader=MinecraftAccess::capabilities($s)['loader'];abort_unless($provider!=='hangar'||$loader==='paper',422,'Hangar is available for Paper servers.');
        return $this->catalog->pluginSearch($v['query']??'',$loader,$v['game_version'],(int)($v['offset']??0),$provider);
    }
    public function pluginVersions(GetServerRequest $r,Server $s,string $project): array
    {
        MinecraftAccess::requirePlugins($s);abort_unless(preg_match('/^[a-zA-Z0-9_-]{1,100}$/',$project),422,'Invalid project.');
        $v=$r->validate(['game_version'=>'required|string|max:32|regex:/^[a-zA-Z0-9.\-_]+$/','provider'=>'nullable|in:modrinth,hangar']);
        $provider=$v['provider']??'modrinth';$loader=MinecraftAccess::capabilities($s)['loader'];abort_unless($provider!=='hangar'||$loader==='paper',422,'Hangar is available for Paper servers.');
        return ['versions'=>$this->catalog->pluginVersions($project,$loader,$v['game_version'],$provider)];
    }
    public function pluginInstall(GetServerRequest $r,Server $s): array
    {
        MinecraftAccess::requirePlugins($s);$this->permission($r,$s,'file.create');$this->permission($r,$s,'file.read');
        $v=$r->validate(['project'=>'required|string|regex:/^[A-Za-z0-9]{1,32}$/','version'=>'required|string|regex:/^[A-Za-z0-9]{1,32}$/','game_version'=>'required|string|max:32|regex:/^[a-zA-Z0-9.\-_]+$/','provider'=>'nullable|in:modrinth,hangar']);
        $provider=$v['provider']??'modrinth';$loader=MinecraftAccess::capabilities($s)['loader'];abort_unless($provider!=='hangar'||$loader==='paper',422,'Hangar is available for Paper servers.');
        $download=$this->catalog->resolvePlugin($v['project'],$v['version'],$loader,$v['game_version'],$provider);$this->catalog->allowUrl($download['url']);
        return $this->saveDownload($r,$s,$download,'/plugins','server:minecraft.plugin.install');
    }
    private function saveDownload(GetServerRequest $r,Server $s,array $d,string $folder,string $event): array
    {
        $filename=$d['filename'];abort_unless(preg_match('/^[a-zA-Z0-9._+\-]{1,220}\.jar$/',$filename) && basename($filename)===$filename,422,'Unsupported download filename.');
        $lock=Cache::lock('mc-download:'.$s->uuid,180);abort_unless($lock->get(),409,'A download is already in progress for this server.');
        try {
            $repo=$this->files->setServer($s);$root=$repo->getDirectory('/');$entry=collect($root)->firstWhere('name',trim($folder,'/'));
            if($entry){abort_if($entry['file'] ?? false,409,'The target folder name is already used by a file.');}else{$repo->createDirectory(trim($folder,'/'),'/');}
            $entries=$repo->getDirectory($folder);abort_if(collect($entries)->contains(fn($f)=>($f['name']??'')===$filename),409,'This exact file is already installed. Existing files were preserved.');
            $repo->pull($d['url'],$folder,['filename'=>$filename,'foreground'=>true]);
            $saved=collect($repo->getDirectory($folder))->firstWhere('name',$filename);abort_unless($saved && ($saved['size']??0)>0,502,'The node did not confirm a completed download. Refresh Files before retrying.');
            Activity::event($event)->subject($s)->property('file',$folder.'/'.$filename)->property('version',$d['version'])->log();
            return ['path'=>$folder.'/'.$filename,'filename'=>$filename,'version'=>$d['version'],'dependencies'=>$d['dependencies']??[]];
        } finally {$lock->release();}
    }
    public function players(GetServerRequest $r,Server $s): array
    {
        MinecraftAccess::requireMinecraft($s);
        $stats=cache()->remember('resources:'.$s->uuid,20,fn()=>$this->daemon->setServer($s)->getDetails());$offline=in_array($stats['state']??'', ['offline','stopped'],true);
        $status=$offline ? ['available'=>true,'online'=>0,'max'=>null,'players'=>[]] : app(MinecraftStatusService::class)->query($s);
        $canRead=$r->user()->can('file.read-content',$s);
        if(!$offline && $canRead && $r->user()->can('control.console',$s)){$live=app(\Pterodactyl\Services\Minecraft\LivePlayerRoster::class)->query($s);if($live)$status=$live;}
        $bridge=$canRead&&!$offline?app(\Pterodactyl\Services\Minecraft\UtilsBridge::class)->state($s):null;
        if($bridge){$status=['available'=>true,'online'=>count($bridge['players']??[]),'max'=>$status['max']??null,'players'=>array_map(fn($p)=>['name'=>$p['name'],'id'=>$p['uuid']],$bridge['players']??[])];}
        $sample=$status['players']??[];$known=[];
        if($canRead){$known=$this->readJson($s,'/usercache.json')??[];}
        $names=[];
        foreach(array_merge($sample,array_slice($known,0,500)) as $p){$name=$p['name']??'';$uuid=$p['id']??$p['uuid']??'';if(!preg_match('/^[a-zA-Z0-9_]{1,16}$/',$name))continue;$uuid=$this->uuid($uuid);$key=strtolower($name);if(!isset($names[$key]))$names[$key]=['name'=>$name,'uuid'=>$uuid,'online'=>null];elseif(!$names[$key]['uuid'] && $uuid)$names[$key]['uuid']=$uuid;}
        $sampleNames=array_map(fn($p)=>strtolower($p['name']??''),$sample);$complete=($status['available']??false) && count($sample)>=($status['online']??0);
        foreach($names as &$p){$p['online']=in_array(strtolower($p['name']),$sampleNames,true) ? true : ($complete ? false : null);}
        if($bridge)foreach($bridge['players']??[]as$profile){$key=strtolower($profile['name']??'');if(isset($names[$key]))$names[$key]['skin_url']=$profile['skin_url']??null;}
        return ['available'=>(bool)($status['available']??false),'state'=>$stats['state']??null,'online'=>$status['online']??null,'max'=>$status['max']??null,'sample_limited'=>!$complete,'players'=>array_values($names),'can_read_stats'=>$canRead];
    }
    public function player(GetServerRequest $r,Server $s,string $uuid): array
    {
        MinecraftAccess::requireMinecraft($s);$this->permission($r,$s,'file.read-content');$uuid=$this->uuid($uuid);abort_unless($uuid,422,'Invalid player UUID.');
        $world='world';try{$properties=$this->files->setServer($s)->getContent('/server.properties',65536);if(preg_match('/^level-name=(.+)$/m',$properties,$m))$world=trim($m[1]);}catch(\Throwable $e){}
        abort_unless(preg_match('#^[a-zA-Z0-9 _/\-]{1,100}$#',$world) && !str_contains($world,'..'),422,'The configured world path is unsupported.');$world='/'.trim($world,'/');
        $data=$this->readJson($s,$world.'/players/stats/'.$uuid.'.json') ?? $this->readJson($s,$world.'/stats/'.$uuid.'.json');$custom=$data['stats']['minecraft:custom']??[];$nbt=null;$savedData=false;
        foreach([$world.'/players/data/'.$uuid.'.dat',$world.'/playerdata/'.$uuid.'.dat'] as $playerPath){try{$raw=$this->files->setServer($s)->getContent($playerPath,1048576);$nbt=app(PlayerNbt::class)->decode($raw);$savedData=true;break;}catch(\Throwable $e){}}
        $position=$nbt['Pos']??null;if(!is_array($position)||count($position)!==3||!collect($position)->every(fn($n)=>is_numeric($n)&&is_finite((float)$n)))$position=null;
        $live=app(\Pterodactyl\Services\Minecraft\UtilsBridge::class)->player($s,$uuid);
        if($live){$live['available']=true;$live['stats_available']=$data!==null;$live['saved_data_available']=true;$live['saved_snapshot']=false;$live['live']=true;$live['live_position']=$live['position'];$live['position']=array_values(array_map(fn($k)=>$live['position'][$k],['x','y','z']));$live['dimension']=$live['live_position']['dimension'];$live['distance_meters']=$data!==null?array_sum(array_filter($custom,fn($k)=>str_ends_with($k,'_one_cm'),ARRAY_FILTER_USE_KEY))/100:null;foreach(['blocks_broken'=>'minecraft:mined','entities_killed'=>'minecraft:killed','items_used'=>'minecraft:used']as$key=>$stat)$live[$key]=$this->top($data['stats'][$stat]??[]);return $live;}
        $moderation=[];foreach(['operator'=>'/ops.json','whitelisted'=>'/whitelist.json','banned'=>'/banned-players.json']as$key=>$path){$entries=$this->readJson($s,$path);$moderation[$key]=$entries===null?null:collect($entries)->contains(fn($entry)=>strtolower($entry['uuid']??'')===$uuid);}
        $inventory=fn($items)=>array_values(array_map(fn($i)=>['id'=>mb_substr((string)($i['id']??'unknown'),0,100),'count'=>(int)($i['count']??$i['Count']??1),'slot'=>(int)($i['Slot']??0)],array_filter(array_slice(is_array($items)?$items:[],0,100),fn($i)=>is_array($i))));
        return ['operator'=>$moderation['operator'],'whitelisted'=>$moderation['whitelisted'],'banned'=>$moderation['banned'],'uuid'=>$uuid,'available'=>$data!==null || $savedData || in_array(true,$moderation,true),'stats_available'=>$data!==null,'saved_data_available'=>$savedData,'playtime_seconds'=>isset($custom['minecraft:play_time'])?$custom['minecraft:play_time']/20:(isset($custom['minecraft:play_one_minute'])?$custom['minecraft:play_one_minute']/20:null),'deaths'=>$custom['minecraft:deaths']??null,'kills'=>$custom['minecraft:player_kills']??null,'mob_kills'=>$custom['minecraft:mob_kills']??null,'distance_meters'=>$data!==null?array_sum(array_filter($custom,fn($key)=>str_ends_with($key,'_one_cm'),ARRAY_FILTER_USE_KEY))/100:null,'blocks_broken'=>$this->top($data['stats']['minecraft:mined']??[]),'entities_killed'=>$this->top($data['stats']['minecraft:killed']??[]),'items_used'=>$this->top($data['stats']['minecraft:used']??[]),'position'=>$position,'dimension'=>is_string($nbt['Dimension']??null)?$nbt['Dimension']:null,'xp_level'=>$nbt['XpLevel']??null,'xp_points'=>$nbt['XpTotal']??null,'inventory'=>$inventory($nbt['Inventory']??[]),'ender_chest'=>$inventory($nbt['EnderItems']??[]),'world'=>$world,'saved_snapshot'=>true];
    }
    private function uuid(string $id): ?string { $id=strtolower(str_replace('-','',$id));return preg_match('/^[a-f0-9]{32}$/',$id)?substr($id,0,8).'-'.substr($id,8,4).'-'.substr($id,12,4).'-'.substr($id,16,4).'-'.substr($id,20):null; }
    private function readJson(Server $s,string $path): ?array {try{$json=$this->files->setServer($s)->getContent($path,1048576);$d=json_decode($json,true);return is_array($d)?$d:null;}catch(\Throwable $e){return null;}}
    private function top(array $data): array { arsort($data);return array_map(fn($k,$v)=>['id'=>$k,'count'=>(int)$v],array_keys(array_slice($data,0,20,true)),array_values(array_slice($data,0,20,true))); }
}
