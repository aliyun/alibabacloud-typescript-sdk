// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeJobPerformanceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data migration, data synchronization, or change tracking task.
   * 
   * @example
   * n99m9jx822k****
   */
  dtsJobId?: string;
  /**
   * @remarks
   * The end time of the query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1741082583
   */
  endTime?: number;
  /**
   * @remarks
   * The metric scope.
   * 
   * @example
   * serverlessDu
   */
  fields?: string;
  /**
   * @remarks
   * The ID of the data migration, data synchronization, or change tracking task.
   * 
   * This parameter is required.
   * 
   * @example
   * n99m9jx822k****
   */
  jobId?: string;
  /**
   * @remarks
   * The region ID. Specify this parameter to indicate the region where the instance resides. For more information, see the list of supported regions.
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
   * rg-acfmzawhxxc****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The start time of the query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1741082583
   */
  startTime?: number;
  /**
   * @remarks
   * Specifies whether the node is a seamless integration (Zero-ETL) node. Valid values:
   * 
   * - true: Yes.
   * - false: No.
   * 
   * @example
   * true
   */
  zeroEtlJob?: boolean;
  static names(): { [key: string]: string } {
    return {
      dtsJobId: 'DtsJobId',
      endTime: 'EndTime',
      fields: 'Fields',
      jobId: 'JobId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      startTime: 'StartTime',
      zeroEtlJob: 'ZeroEtlJob',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dtsJobId: 'string',
      endTime: 'number',
      fields: 'string',
      jobId: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      startTime: 'number',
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

