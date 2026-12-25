// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RecipeResourceView } from "./RecipeResourceView";


export class RecipeEvalDetailView extends $dara.Model {
  /**
   * @remarks
   * 评测启动命令
   * 
   * @example
   * python -m verl.trainer.main_ppo val_only=true
   */
  command?: string;
  /**
   * @remarks
   * 评测子表行 ID，恒为具体解析出的行
   * 
   * @example
   * 3001
   */
  detailId?: number;
  /**
   * @remarks
   * 评测子表的模板环境变量，map<string,string>，含值全量回显（不脱敏）；因此模板内不得存放凭据。Mode=Eval 的作业取本子表的值，与训练子表各自独立
   * 
   * @example
   * {"PYTHONPATH":"/opt/eval/verl"}
   */
  envs?: { [key: string]: string };
  /**
   * @remarks
   * 评测镜像，digest 固定
   * 
   * @example
   * registry.example.com/rls/verl@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  image?: string;
  /**
   * @remarks
   * 是否由平台显式发布为共享默认评测子表。解析先查当前工作空间默认，再回退官方预置发布的公共默认。false 为私有明细；其他空空间明细不会自动作为公共默认。继承仍需当前操作工作空间 RAM 权限。
   * 
   * @example
   * false
   */
  isDefaultDetail?: boolean;
  /**
   * @remarks
   * 子表所属模型名
   * 
   * @example
   * qwen
   */
  model?: string;
  /**
   * @remarks
   * 框架默认参数层，原始 JSON 对象回显
   * 
   * @example
   * {"data.val_files":["/mnt/input/gsm8k/test.parquet"]}
   */
  paramsJson?: { [key: string]: any };
  /**
   * @remarks
   * 配置渲染器，取值：hydra
   * 
   * @example
   * hydra
   */
  renderer?: string;
  /**
   * @remarks
   * 已解析的评测资源池
   */
  resource?: RecipeResourceView;
  /**
   * @remarks
   * 预计运行时长（分钟）；0 表示模板不表态，作业不设运行时长上限
   * 
   * @example
   * 30
   */
  runtimeMinutes?: number;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      detailId: 'DetailId',
      envs: 'Envs',
      image: 'Image',
      isDefaultDetail: 'IsDefaultDetail',
      model: 'Model',
      paramsJson: 'ParamsJson',
      renderer: 'Renderer',
      resource: 'Resource',
      runtimeMinutes: 'RuntimeMinutes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: 'string',
      detailId: 'number',
      envs: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      image: 'string',
      isDefaultDetail: 'boolean',
      model: 'string',
      paramsJson: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      renderer: 'string',
      resource: RecipeResourceView,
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

