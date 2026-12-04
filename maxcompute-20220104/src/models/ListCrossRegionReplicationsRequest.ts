// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossRegionReplicationsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup region. If this parameter is omitted or left empty, the query scope includes all backup regions that meet the other conditions.
   * 
   * @example
   * cn-hangzhou
   */
  backupRegion?: string;
  /**
   * @remarks
   * A legacy compatibility parameter. You can omit this parameter. Passing a value for this parameter does not change the query start point. Use pageNumber to specify the page number.
   * 
   * @example
   * 0
   */
  marker?: number;
  /**
   * @remarks
   * A legacy compatibility parameter. You can omit this parameter. Passing a value for this parameter does not change the number of entries per page. Use pageSize to specify the number of entries per page.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of tasks to return per page. Default value: 10. The value must be greater than 0. If the value exceeds 50, it is processed as 50.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The name of the source MaxCompute project. The name is matched exactly. If this parameter is omitted or left empty, the query scope includes all projects that meet the other conditions.
   * 
   * @example
   * example_project
   */
  projectName?: string;
  /**
   * @remarks
   * The tenant ID, which is used to filter the replication tasks of the tenant. If this parameter is omitted or left empty, the tenant ID corresponding to the current request identity is used.
   * 
   * @example
   * 1000000000000000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      backupRegion: 'backupRegion',
      marker: 'marker',
      maxItem: 'maxItem',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      projectName: 'projectName',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupRegion: 'string',
      marker: 'number',
      maxItem: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      projectName: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

