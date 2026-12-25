// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RecipeSpec } from "./RecipeSpec";


export class RecipeResource extends $dara.Model {
  /**
   * @remarks
   * 资源池类型，取值：train / eval / inference；留空则由存储层按所属槽位默认，训练子表的 TrainResource 必须为 train、InferenceResource 必须为 inference，评测子表的资源必须为 eval，不允许跨类型共享
   * 
   * @example
   * train
   */
  resourceType?: string;
  /**
   * @remarks
   * 资源规格 JSON 数组，采用 CustomJob 资源形状（扁平的 pod_count / ecs_spec / cpu / memory / gpu / gpu_type / shared_memory / quota_id）；原样透传，必填。当前由 Recipe 启动 RLJob 的路径只消费单个 train 规格、单一配额且不支持 ecs_spec，多规格 / 多配额 / ecs_spec 需待 RLJob 侧开放
   * 
   * This parameter is required.
   * 
   * @example
   * [{"PodCount":1,"CPU":"4","Memory":"8Gi","GPU":"1","GPUType":"A100","QuotaId":"quotag2uo09dyp40"}]
   */
  specs?: RecipeSpec[];
  static names(): { [key: string]: string } {
    return {
      resourceType: 'ResourceType',
      specs: 'Specs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceType: 'string',
      specs: { 'type': 'array', 'itemType': RecipeSpec },
    };
  }

  validate() {
    if(Array.isArray(this.specs)) {
      $dara.Model.validateArray(this.specs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

