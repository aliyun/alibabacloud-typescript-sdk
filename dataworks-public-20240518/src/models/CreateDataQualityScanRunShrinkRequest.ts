// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataQualityScanRunShrinkRequest extends $dara.Model {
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
  parametersShrink?: string;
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
  runtimeResourceShrink?: string;
  static names(): { [key: string]: string } {
    return {
      dataQualityScanId: 'DataQualityScanId',
      parametersShrink: 'Parameters',
      projectId: 'ProjectId',
      runtimeResourceShrink: 'RuntimeResource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataQualityScanId: 'number',
      parametersShrink: 'string',
      projectId: 'number',
      runtimeResourceShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

