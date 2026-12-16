// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeModelClassListRequest extends $dara.Model {
  /**
   * @remarks
   * The specification code used for exact filtering. The filtered results represent the intersection of the associated database family and the model support scope.
   * 
   * @example
   * polar.ai.g8.2xlarge
   */
  classCode?: string;
  /**
   * @remarks
   * The name of the model asset. For public models, use the platform model name. For custom models, use CustomModelName.
   * 
   * @example
   * Qwen3-32B
   */
  modelName?: string;
  /**
   * @remarks
   * The model type. Valid values: public and custom. If this parameter is not empty, ModelName must also be provided.
   * 
   * @example
   * custom
   */
  modelType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The associated database type. Valid values: mysql and pg. If this parameter is not provided or is left empty, the default value is pg. This parameter is independent of the inference engine.
   * 
   * @example
   * mysql
   */
  relatedDBType?: string;
  static names(): { [key: string]: string } {
    return {
      classCode: 'ClassCode',
      modelName: 'ModelName',
      modelType: 'ModelType',
      regionId: 'RegionId',
      relatedDBType: 'RelatedDBType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      classCode: 'string',
      modelName: 'string',
      modelType: 'string',
      regionId: 'string',
      relatedDBType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

