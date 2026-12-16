// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataQualityScanShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The compute engine used when the data quality scan runs. This parameter is optional. If you do not specify this parameter, the data source connection specified in the spec is used.
   */
  computeResourceShrink?: string;
  /**
   * @remarks
   * The description of the data quality scan.
   * 
   * @example
   * Daily data quality scanning of ods tables.
   */
  description?: string;
  /**
   * @remarks
   * The hook configurations that take effect after the data quality scan finishes running.
   */
  hooksShrink?: string;
  /**
   * @remarks
   * The ID of the data quality scan. You can obtain the ID from the `PageInfo.DataQualityScans[].Id` parameter returned by the [ListDataQualityScans](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityScans) operation.
   * 
   * @example
   * 10001
   */
  id?: number;
  /**
   * @remarks
   * The name of the data quality scan.
   * 
   * @example
   * data_quality_scan_001
   */
  name?: string;
  /**
   * @remarks
   * The user ID of the owner of the data quality scan.
   * 
   * @example
   * 231263586109857423
   */
  owner?: string;
  /**
   * @remarks
   * The execution parameters defined for the data quality scan.
   */
  parametersShrink?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace to which the data quality scan belongs. You can call the [ListProjects](https://help.aliyun.com/document_detail/2852607.html) operation to obtain the workspace ID.
   * 
   * @example
   * 101
   */
  projectId?: number;
  /**
   * @remarks
   * The resource group used when the data quality scan runs.
   */
  runtimeResourceShrink?: string;
  /**
   * @remarks
   * The spec code of the data quality scan. This parameter is required. For more information, see [Data quality spec configuration guide](https://help.aliyun.com/document_detail/2963394.html).
   * 
   * @example
   * {
   *     "datasets": [
   *         {
   *             "type": "Table",
   *             "dataSource": {
   *                 "name": "odps_first",
   *                 "envType": "Prod"
   *             },
   *             "tables": [
   *                 "ods_d_user_info"
   *             ],
   *             "filter": "pt = $[yyyymmdd-1]"
   *         }
   *     ],
   *     "rules": [
   *         {
   *             "assertion": "row_count > 0"
   *         }, {
   *             "templateId": "SYSTEM:field:null_value:fixed",
   *             "pass": "when = 0",
   *             "name": "The id cannot be empty.",
   *             "severity": "High",
   *              "identity": "a-customized-data-quality-rule-uuid"
   *         }
   *     ]
   * }
   */
  spec?: string;
  /**
   * @remarks
   * The trigger settings for the data quality scan.
   */
  triggerShrink?: string;
  static names(): { [key: string]: string } {
    return {
      computeResourceShrink: 'ComputeResource',
      description: 'Description',
      hooksShrink: 'Hooks',
      id: 'Id',
      name: 'Name',
      owner: 'Owner',
      parametersShrink: 'Parameters',
      projectId: 'ProjectId',
      runtimeResourceShrink: 'RuntimeResource',
      spec: 'Spec',
      triggerShrink: 'Trigger',
    };
  }

  static types(): { [key: string]: any } {
    return {
      computeResourceShrink: 'string',
      description: 'string',
      hooksShrink: 'string',
      id: 'number',
      name: 'string',
      owner: 'string',
      parametersShrink: 'string',
      projectId: 'number',
      runtimeResourceShrink: 'string',
      spec: 'string',
      triggerShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

