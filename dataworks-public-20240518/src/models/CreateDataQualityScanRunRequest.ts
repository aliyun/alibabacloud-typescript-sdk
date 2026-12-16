// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataQualityScanRunRequestParameters extends $dara.Model {
  /**
   * @remarks
   * The parameter name. Supported parameters:
   * - triggerTime
   * 
   * Other scheduling parameters are not supported.
   * 
   * @example
   * triggerTime
   */
  name?: string;
  /**
   * @remarks
   * The value of the run parameter. If `Name` is `triggerTime`, specify the millisecond-level UNIX timestamp corresponding to the scheduling time as a string.
   * 
   * @example
   * 1775812636000
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDataQualityScanRunRequestRuntimeResource extends $dara.Model {
  /**
   * @remarks
   * The reserved compute unit (CU) configuration when the resource group runs the data quality monitoring task.
   * 
   * @example
   * 0.25
   */
  cu?: number;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * e9455a13-ff00-4965-833c-337546ba4854
   */
  id?: string;
  /**
   * @remarks
   * The image settings when the resource group is used to run the data quality monitoring task.
   * 
   * @example
   * i-xxxxxx
   */
  image?: string;
  static names(): { [key: string]: string } {
    return {
      cu: 'Cu',
      id: 'Id',
      image: 'Image',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      id: 'string',
      image: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDataQualityScanRunRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data quality monitoring task to run. This parameter is required. Call the [ListDataQualityScans](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityScans) operation to query the quality monitoring tasks in the destination workspace, read the `Id` from the target record in `PageInfo.DataQualityScans[]`, and use the corresponding `ProjectId` to submit the run.
   * 
   * @example
   * 20000001
   */
  dataQualityScanId?: number;
  /**
   * @remarks
   * The parameter settings used during the actual run. The `triggerTime` parameter is required.
   */
  parameters?: CreateDataQualityScanRunRequestParameters[];
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  /**
   * @remarks
   * The scheduling resource group used during the runtime of the data quality monitoring task. This parameter shares the same data structure as the scheduling API.
   */
  runtimeResource?: CreateDataQualityScanRunRequestRuntimeResource;
  static names(): { [key: string]: string } {
    return {
      dataQualityScanId: 'DataQualityScanId',
      parameters: 'Parameters',
      projectId: 'ProjectId',
      runtimeResource: 'RuntimeResource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataQualityScanId: 'number',
      parameters: { 'type': 'array', 'itemType': CreateDataQualityScanRunRequestParameters },
      projectId: 'number',
      runtimeResource: CreateDataQualityScanRunRequestRuntimeResource,
    };
  }

  validate() {
    if(Array.isArray(this.parameters)) {
      $dara.Model.validateArray(this.parameters);
    }
    if(this.runtimeResource && typeof (this.runtimeResource as any).validate === 'function') {
      (this.runtimeResource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

