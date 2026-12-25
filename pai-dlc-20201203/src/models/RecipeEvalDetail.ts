// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RecipeResource } from "./RecipeResource";


export class RecipeEvalDetail extends $dara.Model {
  /**
   * @remarks
   * 评测启动命令（argv 形态）。选填：留空表示模板不表态，建作业时由调用方供给；参数层的字符串型 pai.entrypoint（模块形态）优先于本字段，此时 Command 存而不生效
   * 
   * @example
   * python -m verl.trainer.main_ppo val_only=true
   */
  command?: string;
  /**
   * @remarks
   * 模板环境变量，map<string,string>；评测作业取本子表的值（与训练子表各自独立，因为两侧镜像不同）。建作业时与请求的 Envs 按 key 合并，同名以请求为准；禁止放入凭据，以 _PAI_PRIVATE_ENV_ 开头的名字会被拒
   * 
   * @example
   * {"PYTHONPATH":"/opt/eval/verl"}
   */
  envs?: { [key: string]: string };
  /**
   * @remarks
   * 评测镜像。选填：留空表示模板不表态，建作业时由调用方供给。填写时必须固定到 sha256 摘要（name@sha256:<64 位十六进制>）或显式 tag（name:tag）；裸镜像名（隐式 :latest）会被拒绝
   * 
   * @example
   * registry.example.com/rls/verl@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  image?: string;
  /**
   * @remarks
   * 仅平台调用方可置 true，且仍须通过本次 WorkspaceId 的 RAM 鉴权。custom 发布的默认限其工作空间；官方 preset 发布的默认不绑定用户空间，作为公共官方回退。继承先查当前空间默认，再回退公共官方默认。false 为普通明细，不参加默认继承，但通过来源 Recipe 的读取鉴权后仍可按 ID 引用；其他空空间明细不会自动公开。
   * 
   * @example
   * false
   */
  isDefaultDetail?: boolean;
  /**
   * @remarks
   * 子表所属模型名；留空则继承主行 Model
   * 
   * @example
   * qwen
   */
  model?: string;
  /**
   * @remarks
   * 框架默认参数层，原始 JSON 对象；作为默认值层，创建时不做保留键校验，出现时必须是合法 JSON
   * 
   * @example
   * {"data.val_files":["/mnt/input/gsm8k/test.parquet"]}
   */
  paramsJson?: { [key: string]: any };
  /**
   * @remarks
   * 配置渲染器，取值：hydra；一期仅实现 hydra，留空即默认
   * 
   * @example
   * hydra
   */
  renderer?: string;
  /**
   * @remarks
   * 内联资源池；与 ResourceId 二选一，内联资源必须为 eval 类型。引用既有池时须满足来源 Recipe 的工作空间范围和读取权限。
   */
  resource?: RecipeResource;
  /**
   * @remarks
   * 引用既有评测资源池行 ID；与 Resource 二选一，不存在返回 Recipe.InvalidParameter（400），原有资源类型校验保持。该行须从当前租户及工作空间的来源 Recipe 或公共官方来源 Recipe 到达，同时通过本次 paidlc:CreateRecipe 与来源 paidlc:GetRecipe 鉴权；同一行的任一可读来源即可，无需 SourceRecipeId。
   * 
   * @example
   * 1002
   */
  resourceId?: number;
  /**
   * @remarks
   * 预计运行时长（分钟），须 >= 0；0 与缺省均表示模板不表态，作业不设运行时长上限（无平台默认值）
   * 
   * @example
   * 30
   */
  runtimeMinutes?: number;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      envs: 'Envs',
      image: 'Image',
      isDefaultDetail: 'IsDefaultDetail',
      model: 'Model',
      paramsJson: 'ParamsJson',
      renderer: 'Renderer',
      resource: 'Resource',
      resourceId: 'ResourceId',
      runtimeMinutes: 'RuntimeMinutes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: 'string',
      envs: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      image: 'string',
      isDefaultDetail: 'boolean',
      model: 'string',
      paramsJson: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      renderer: 'string',
      resource: RecipeResource,
      resourceId: 'number',
      runtimeMinutes: 'number',
    };
  }

  validate() {
    if(this.envs) {
      $dara.Model.validateMap(this.envs);
    }
    if(this.paramsJson) {
      $dara.Model.validateMap(this.paramsJson);
    }
    if(this.resource && typeof (this.resource as any).validate === 'function') {
      (this.resource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

