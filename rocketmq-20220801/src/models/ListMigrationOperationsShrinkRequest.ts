// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMigrationOperationsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The business status of the operation.
   */
  businessStatusShrink?: string;
  /**
   * @remarks
   * The filter conditions for the query.
   * 
   * >
   * > - Supports filtering based on the operationKey, which is the topic name.
   * 
   * @example
   * xx
   */
  filter?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rmq-cn-zxu37eiqq0x
   */
  instanceId?: string;
  /**
   * @remarks
   * The operation status.
   */
  operationStatusShrink?: string;
  /**
   * @remarks
   * The operation type.
   * 
   * This parameter is required.
   * 
   * @example
   * MIGRATE_MESSAGE
   */
  operationType?: string;
  /**
   * @remarks
   * The page number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      businessStatusShrink: 'businessStatus',
      filter: 'filter',
      instanceId: 'instanceId',
      operationStatusShrink: 'operationStatus',
      operationType: 'operationType',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessStatusShrink: 'string',
      filter: 'string',
      instanceId: 'string',
      operationStatusShrink: 'string',
      operationType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

