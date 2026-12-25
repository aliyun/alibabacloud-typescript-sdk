// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RecipeResourceView } from "./RecipeResourceView";


export class RecipeTrainDetailView extends $dara.Model {
  /**
   * @remarks
   * 训练启动命令
   * 
   * @example
   * python -m verl.trainer.main_ppo
   */
  command?: string;
  /**
   * @remarks
   * 训练子表行 ID，恒为具体解析出的行
   * 
   * @example
   * 2001
   */
  detailId?: number;
  /**
   * @remarks
   * 训练子表的模板环境变量，map<string,string>，含值全量回显（不脱敏）；因此模板内不得存放凭据。为空表示模板不设环境变量；建作业时与请求 Envs 按 key 合并且同名以请求为准
   * 
   * @example
   * {"PYTHONPATH":"/workspace/verl"}
   */
  envs?: { [key: string]: string };
  /**
   * @remarks
   * 训练镜像，digest 固定
   * 
   * @example
   * registry.example.com/rls/verl@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  image?: string;
  /**
   * @remarks
   * 推理侧（rollout）镜像，digest 固定；仅 TrainerMode=SeparateAsync 时被建作业消费，为空表示模板未提供推理侧镜像
   * 
   * @example
   * registry.example.com/rls/sglang@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  inferenceImage?: string;
  /**
   * @remarks
   * 推理侧框架默认参数层，原始 JSON 对象回显；仅 TrainerMode=SeparateAsync 时参与合并并压过 TrainingParamsJson，其余形态下回显但不生效
   * 
   * @example
   * {"actor_rollout_ref.rollout.name":"sglang","trainer.disaggregated.enable":true}
   */
  inferenceParamsJson?: { [key: string]: any };
  /**
   * @remarks
   * 已解析的推理侧资源池（inference 类型）；仅 TrainerMode=SeparateAsync 时被建作业消费，为空表示模板未提供推理侧资源
   */
  inferenceResource?: RecipeResourceView;
  /**
   * @remarks
   * 是否由平台显式发布为共享默认训练子表。解析先查当前工作空间默认，再回退官方预置发布的公共默认。false 为私有明细；其他空空间明细不会自动作为公共默认。继承仍需当前操作工作空间 RAM 权限。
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
   * 配置渲染器，取值：hydra
   * 
   * @example
   * hydra
   */
  renderer?: string;
  /**
   * @remarks
   * 预计运行时长（分钟）；0 表示模板不表态，作业不设运行时长上限
   * 
   * @example
   * 120
   */
  runtimeMinutes?: number;
  /**
   * @remarks
   * 默认 checkpoint 保存间隔步数；-1 表示不保存
   * 
   * @example
   * 10
   */
  saveIntervalStepsDefault?: number;
  /**
   * @remarks
   * 已解析的训练侧资源池
   */
  trainResource?: RecipeResourceView;
  /**
   * @remarks
   * 训推执行形态，取值：Sync / ColocateAsync / SeparateAsync
   * 
   * @example
   * Sync
   */
  trainerMode?: string;
  /**
   * @remarks
   * 训练侧框架默认参数层，原始 JSON 对象回显
   * 
   * @example
   * {"algorithm.adv_estimator":"gae"}
   */
  trainingParamsJson?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      detailId: 'DetailId',
      envs: 'Envs',
      image: 'Image',
      inferenceImage: 'InferenceImage',
      inferenceParamsJson: 'InferenceParamsJson',
      inferenceResource: 'InferenceResource',
      isDefaultDetail: 'IsDefaultDetail',
      model: 'Model',
      renderer: 'Renderer',
      runtimeMinutes: 'RuntimeMinutes',
      saveIntervalStepsDefault: 'SaveIntervalStepsDefault',
      trainResource: 'TrainResource',
      trainerMode: 'TrainerMode',
      trainingParamsJson: 'TrainingParamsJson',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: 'string',
      detailId: 'number',
      envs: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      image: 'string',
      inferenceImage: 'string',
      inferenceParamsJson: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      inferenceResource: RecipeResourceView,
      isDefaultDetail: 'boolean',
      model: 'string',
      renderer: 'string',
      runtimeMinutes: 'number',
      saveIntervalStepsDefault: 'number',
      trainResource: RecipeResourceView,
      trainerMode: 'string',
      trainingParamsJson: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.envs) {
      $dara.Model.validateMap(this.envs);
    }
    if(this.inferenceParamsJson) {
      $dara.Model.validateMap(this.inferenceParamsJson);
    }
    if(this.inferenceResource && typeof (this.inferenceResource as any).validate === 'function') {
      (this.inferenceResource as any).validate();
    }
    if(this.trainResource && typeof (this.trainResource as any).validate === 'function') {
      (this.trainResource as any).validate();
    }
    if(this.trainingParamsJson) {
      $dara.Model.validateMap(this.trainingParamsJson);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

