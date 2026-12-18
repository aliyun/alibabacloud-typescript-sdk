// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePreCheckStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data migration, data synchronization, or change tracking task.
   * 
   * This parameter is required.
   * 
   * @example
   * i03e3zty16i****
   */
  dtsJobId?: string;
  /**
   * @remarks
   * The task code. Specify this parameter to filter the types of subtasks to query for a DTS task. Valid values:
   * 
   * - **01**: precheck.
   * - **02**: schema migration or initialization.
   * - **03**: full data migration or initialization.
   * - **04**: incremental data migration or synchronization.
   * 
   * This parameter is required.
   * 
   * @example
   * 01
   */
  jobCode?: string;
  /**
   * @remarks
   * The filter condition for fuzzy matching of table names.
   * 
   * @example
   * dewuprop
   */
  name?: string;
  /**
   * @remarks
   * The page number. Valid values: an integer greater than **0** and less than or equal to the maximum value of the Integer data type. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNo?: string;
  /**
   * @remarks
   * The number of entries per page. Default value: **20**.
   * 
   * @example
   * 30
   */
  pageSize?: string;
  /**
   * @remarks
   * The region ID of the DTS instance. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aekz4us4iruleja
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The filter condition for schema migration, such as tables, views, and functions.
   * 
   * @example
   * View
   */
  structPhase?: string;
  /**
   * @remarks
   * The type of the schema definition. Valid values:
   * 
   * - **before**: schema migration or initial schema synchronization.
   * - **after**: DDL operations during incremental data migration or synchronization.
   * 
   * @example
   * before
   */
  structType?: string;
  /**
   * @remarks
   * Specifies whether the task is a zero-ETL task. Valid values:
   * 
   * - **false**: no.
   * - **true**: yes.
   * 
   * @example
   * false
   */
  zeroEtlJob?: boolean;
  static names(): { [key: string]: string } {
    return {
      dtsJobId: 'DtsJobId',
      jobCode: 'JobCode',
      name: 'Name',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      structPhase: 'StructPhase',
      structType: 'StructType',
      zeroEtlJob: 'ZeroEtlJob',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dtsJobId: 'string',
      jobCode: 'string',
      name: 'string',
      pageNo: 'string',
      pageSize: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      structPhase: 'string',
      structType: 'string',
      zeroEtlJob: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

