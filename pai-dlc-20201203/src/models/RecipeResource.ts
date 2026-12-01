// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RecipeSpec } from "./RecipeSpec";


export class RecipeResource extends $dara.Model {
  /**
   * @remarks
   * The resource pool type. Valid values: train, eval, and inference. If left empty, the storage layer uses the default value based on the slot. For training child tables, TrainResource must be train and InferenceResource must be inference. For evaluation child tables, the resource must be eval. Cross-type sharing is not allowed.
   * 
   * @example
   * train
   */
  resourceType?: string;
  /**
   * @remarks
   * The resource specification JSON array. It uses the CustomJob resource shape with flat pod_count, ecs_spec, cpu, memory, gpu, gpu_type, shared_memory, and quota_id fields. This parameter is passed through as-is and is required. Currently, the path for starting an RLJob from a Recipe only consumes a single train specification and a single quota, and does not support ecs_spec. Support for multiple specifications, multiple quotas, and ecs_spec is pending availability on the RLJob side.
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

