// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetTableStorageTierResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The cause of the failure.
   * 
   * @example
   * The specified partition does not exist.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The partition expression.
   * 
   * @example
   * ds=20261123/region=cn
   */
  partitionSpec?: string;
  /**
   * @remarks
   * The name of the schema.
   * 
   * @example
   * sales
   */
  schemaName?: string;
  /**
   * @remarks
   * The target storage tier.
   * 
   * @example
   * lowfrequency
   */
  storageTier?: string;
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * order_detail
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      errorMessage: 'errorMessage',
      partitionSpec: 'partitionSpec',
      schemaName: 'schemaName',
      storageTier: 'storageTier',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorMessage: 'string',
      partitionSpec: 'string',
      schemaName: 'string',
      storageTier: 'string',
      tableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetTableStorageTierResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of tables or partitions for which the storage tier configuration failed. An empty list is returned if all operations succeed.
   */
  data?: SetTableStorageTierResponseBodyData[];
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': SetTableStorageTierResponseBodyData },
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

