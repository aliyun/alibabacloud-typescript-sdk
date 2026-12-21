// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchGetDataSourceTablesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 144544
   */
  dataSourceId?: number;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 10001
   */
  projectId?: number;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * Serverless_res_group_123456789012345_9876543210****
   */
  resourceGroupId?: string;
  tablesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      projectId: 'ProjectId',
      resourceGroupId: 'ResourceGroupId',
      tablesShrink: 'Tables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'number',
      projectId: 'number',
      resourceGroupId: 'string',
      tablesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

