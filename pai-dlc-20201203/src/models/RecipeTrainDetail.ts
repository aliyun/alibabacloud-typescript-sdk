// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RecipeResource } from "./RecipeResource";


export class RecipeTrainDetail extends $dara.Model {
  /**
   * @remarks
   * 训练启动命令（argv 形态）。选填：留空表示模板不表态，建作业时由 TrainingConfig 的 pai.entrypoint 或 TrainingParamsJson 里的字符串型 pai.entrypoint（模块形态）供给，全都缺则建作业返回 400 configuration.pai.entrypoint: nonempty argv required。填写时它是作业的 pai.entrypoint 来源，但参数层的字符串型 pai.entrypoint 优先（模块形态），此时 Command 存而不生效——模块形态的模板应当留空而不是填一个永远不执行的占位命令
   * 
   * @example
   * python -m verl.trainer.main_ppo
   */
  command?: string;
  /**
   * @remarks
   * 模板环境变量，map<string,string>；建作业时与请求的 Envs 按 key 合并，同名以请求为准。禁止放入凭据；以 _PAI_PRIVATE_ENV_ 开头的名字会被拒。缺省与传空对象均表示模板不设环境变量；平台占用的名字（如 HF_HOME、TMPDIR、RLS_ 前缀）不在创建时拦，但会在建作业时被拒
   * 
   * @example
   * {"PYTHONPATH":"/workspace/verl"}
   */
  envs?: { [key: string]: string };
  /**
   * @remarks
   * 训练镜像。选填：留空表示模板不表态，建作业时由 JobSpecs[].Image 供给，两者都缺则建作业返回 400 JobSpecs.Image: must not be blank。填写时必须固定到 sha256 摘要（name@sha256:<64 位十六进制>）或显式 tag（name:tag）；裸镜像名（隐式 :latest）会被拒绝
   * 
   * @example
   * registry.example.com/rls/verl@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  image?: string;
  /**
   * @remarks
   * 推理侧（rollout）镜像，出现时必须固定到 sha256 摘要（name@sha256:<64 位十六进制>）或显式 tag（name:tag）；仅 TrainerMode=DisaggregateAsync 时消费（构建 rollout 池），其余形态下存而不生效
   * 
   * @example
   * registry.example.com/rls/sglang@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  inferenceImage?: string;
  /**
   * @remarks
   * 推理侧框架默认参数层，原始 JSON 对象；在所有 Train 模式下恒参与合并（rollout 池本身仍只在 DisaggregateAsync 下构建），同名键压过 TrainingParamsJson（与请求侧 TrainingConfig < RolloutConfig 的优先级一致），其余形态下存而不生效
   * 
   * @example
   * {"actor_rollout_ref.rollout.name":"sglang","trainer.disaggregated.enable":true,"trainer.disaggregated.mode":"full","trainer.train_mode":"rl_training"}
   */
  inferenceParamsJson?: { [key: string]: any };
  /**
   * @remarks
   * 推理侧内联资源池；与 InferenceResourceId 二选一，必须为 inference 类型，仅 TrainerMode=SeparateAsync 时消费。规格形状与训练侧一致（Specs 的 pod_count 为 rollout 副本数），不得携带 quota_id，配额由 CreateRLJob.ResourceId 供给；引用既有池时须满足来源 Recipe 的工作空间范围和读取权限。
   */
  inferenceResource?: RecipeResource;
  /**
   * @remarks
   * 引用既有推理侧资源池行 ID；与 InferenceResource 二选一，仅 TrainerMode=SeparateAsync 时消费，不存在返回 Recipe.InvalidParameter（400），原有资源类型校验保持。该行须从当前租户及工作空间的来源 Recipe 或公共官方来源 Recipe 到达，同时通过本次 paidlc:CreateRecipe 与来源 paidlc:GetRecipe 鉴权；同一行的任一可读来源即可，无需 SourceRecipeId。
   * 
   * @example
   * 1002
   */
  inferenceResourceId?: number;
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
   * 配置渲染器，取值：hydra；一期仅实现 hydra，留空即默认
   * 
   * @example
   * hydra
   */
  renderer?: string;
  /**
   * @remarks
   * 预计运行时长（分钟），须 >= 0；0 与缺省均表示模板不表态，作业不设运行时长上限（无平台默认值）
   * 
   * @example
   * 120
   */
  runtimeMinutes?: number;
  /**
   * @remarks
   * 默认 checkpoint 保存间隔步数，须 >= -1；-1 表示不保存
   * 
   * @example
   * 10
   */
  saveIntervalStepsDefault?: number;
  /**
   * @remarks
   * 训练侧内联资源池；与 TrainResourceId 二选一，内联资源必须为 train 类型。引用既有池时须满足来源 Recipe 的工作空间范围和读取权限。
   */
  trainResource?: RecipeResource;
  /**
   * @remarks
   * 引用既有训练侧资源池行 ID；与 TrainResource 二选一，不存在返回 Recipe.InvalidParameter（400），原有资源类型校验保持。该行须从当前租户及工作空间的来源 Recipe 或公共官方来源 Recipe 到达，同时通过本次 paidlc:CreateRecipe 与来源 paidlc:GetRecipe 鉴权；同一行的任一可读来源即可，无需 SourceRecipeId。
   * 
   * @example
   * 1001
   */
  trainResourceId?: number;
  /**
   * @remarks
   * 训推执行形态，取值：ColocateSync / DisaggregateAsync（旧拼写 Sync、ColocateAsync 归一为 ColocateSync，SeparateAsync 归一为 DisaggregateAsync）；DisaggregateAsync 的 rollout 侧由 InferenceImage + InferenceResource 供给，创建模板时不强制填写，缺失会在建作业时按可行动性归因到 RecipeId 或 JobSpecs。由调用方给定，平台不覆盖
   * 
   * @example
   * ColocateSync
   */
  trainerMode?: string;
  /**
   * @remarks
   * 训练侧框架默认参数层，原始 JSON 对象；作为默认值层，创建时不做保留键校验，出现时必须是合法 JSON 对象。不含路径与实验名时，建作业的请求需自带这些键
   * 
   * @example
   * {"algorithm.adv_estimator":"gae","data.train_files":["/mnt/input/gsm8k/train.parquet"]}
   */
  trainingParamsJson?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      envs: 'Envs',
      image: 'Image',
      inferenceImage: 'InferenceImage',
      inferenceParamsJson: 'InferenceParamsJson',
      inferenceResource: 'InferenceResource',
      inferenceResourceId: 'InferenceResourceId',
      isDefaultDetail: 'IsDefaultDetail',
      model: 'Model',
      renderer: 'Renderer',
      runtimeMinutes: 'RuntimeMinutes',
      saveIntervalStepsDefault: 'SaveIntervalStepsDefault',
      trainResource: 'TrainResource',
      trainResourceId: 'TrainResourceId',
      trainerMode: 'TrainerMode',
      trainingParamsJson: 'TrainingParamsJson',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: 'string',
      envs: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      image: 'string',
      inferenceImage: 'string',
      inferenceParamsJson: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      inferenceResource: RecipeResource,
      inferenceResourceId: 'number',
      isDefaultDetail: 'boolean',
      model: 'string',
      renderer: 'string',
      runtimeMinutes: 'number',
      saveIntervalStepsDefault: 'number',
      trainResource: RecipeResource,
      trainResourceId: 'number',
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

