// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTagMetaAssetResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The metadata entity attributes.
   * When **MetaType** is set to **META_DATABASE**, the following information is included:
   * - schemaName: the database name. For PostgreSQL databases, this is the schema name.
   * - catalogName: the catalog name. For PostgreSQL databases, this is the database name.
   * - dbId: the DMS database ID.
   * - instanceResourceId: the instance resource ID. If the database is an ApsaraDB RDS instance, this value is the RDS instance ID.
   * - dbType: the DMS database type.
   * 
   * When **MetaType** is set to **META_TABLE**, the following information is included:
   * - schemaName: the database name. For PostgreSQL databases, this is the schema name.
   * - catalogName: the catalog name. For PostgreSQL databases, this is the database name.
   * - dbId: the DMS database ID.
   * - dbType: the DMS database type.
   * - tableName: the table name.
   * - tableSchemaName: the table schema name. This parameter is valid only for SQL Server databases.
   * 
   * @example
   * {"schemaName": "test"}
   */
  metaEntityAttrs?: { [key: string]: any };
  /**
   * @remarks
   * The metadata type. Valid values:
   * - META_DATABASE: database information.
   * - META_TABLE: table information.
   * 
   * @example
   * META_DATABASE
   */
  metaType?: string;
  static names(): { [key: string]: string } {
    return {
      metaEntityAttrs: 'MetaEntityAttrs',
      metaType: 'MetaType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metaEntityAttrs: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      metaType: 'string',
    };
  }

  validate() {
    if(this.metaEntityAttrs) {
      $dara.Model.validateMap(this.metaEntityAttrs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTagMetaAssetResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: ListTagMetaAssetResponseBodyData[];
  /**
   * @remarks
   * The error code. This parameter is returned when an error occurs.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records that meet the specified conditions.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListTagMetaAssetResponseBodyData },
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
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

