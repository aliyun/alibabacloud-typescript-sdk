// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataImportOrderRequestParamDbItemList extends $dara.Model {
  /**
   * @remarks
   * The ID of the database. Databases are classified into physical databases and logical databases:
   * - Physical database ID: You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) or [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain the value of this parameter.
   * - Logical database ID: You can call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) or [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 1860****
   */
  dbId?: number;
  /**
   * @remarks
   * Specifies whether the database is a logical database. Valid values:
   * - **true**: The database is a logical database.
   * - **false**: The database is a physical database.
   * 
   * > If you set this parameter to **true**, the destination database must be a logical database.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  logic?: boolean;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      logic: 'Logic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'number',
      logic: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDataImportOrderRequestParam extends $dara.Model {
  /**
   * @remarks
   * The attachment key of the imported data. You can call the [GetUserUploadFileJob](https://help.aliyun.com/document_detail/206069.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * upload_big_file_test_orders
   */
  attachmentName?: string;
  /**
   * @remarks
   * The reason for the data import.
   * 
   * @example
   * test
   */
  classify?: string;
  /**
   * @remarks
   * Specifies whether the first row of the CSV file contains column names. Valid values:
   * - **true**: The first row of the CSV file contains column names.
   * - **false**: The first row of the CSV file contains data.
   * 
   * > If **FileType** is set to **CSV**, this parameter is required.
   * 
   * @example
   * true
   */
  csvFirstRowIsColumnDef?: boolean;
  /**
   * @remarks
   * The list of databases to which data is to be imported. Currently, you can import data to only one database at a time.
   * 
   * This parameter is required.
   */
  dbItemList?: CreateDataImportOrderRequestParamDbItemList[];
  /**
   * @remarks
   * The execution method of the ticket. Valid values:
   * - **COMMITOR**: The submitter executes the ticket after the ticket is approved.
   * - **AUTO**: The ticket is automatically executed after it is approved.
   * - **LAST_AUDITOR**: The last approver executes the ticket after the ticket is approved.
   * 
   * @example
   * COMMITOR
   */
  execMode?: string;
  /**
   * @remarks
   * The encoding format of the file. Valid values:
   * - **AUTO**: Automatic recognition.
   * - **UTF-8**: UTF-8 encoding.
   * - **GBK**: GBK encoding.
   * - **ISO-8859-1**: ISO-8859-1 encoding.
   * 
   * @example
   * AUTO
   */
  fileEncoding?: string;
  /**
   * @remarks
   * The type of the file. Valid values:
   * - **SQL**: SQL file.
   * - **CSV**: CSV file.
   * - **EXCEL**: Excel file.
   * - **JSON**: JSON file. Only specific databases, such as MongoDB, support JSON files.
   * 
   * This parameter is required.
   * 
   * @example
   * CSV
   */
  fileType?: string;
  /**
   * @remarks
   * Specifies whether to ignore errors. Valid values:
   * - **true**: Ignores errors. If an error occurs, the failed SQL script is skipped and the execution continues.
   * - **false**: Does not ignore errors. If an error occurs, the subsequent SQL scripts are interrupted and no longer executed.
   * 
   * @example
   * false
   */
  ignoreError?: boolean;
  /**
   * @remarks
   * The import mode. Valid values:
   * - **FAST_MODE**: Fast mode. The file is read during the execution phase, and the SQL statements are directly executed in the specified destination database. This mode has lower security than the safe mode but higher execution efficiency.
   * - **SAFE_MODE**: Safe mode. The file is parsed during the precheck phase, and the SQL or CSV data is cached in the database. During the execution phase, the data is read from the cache and executed in the specified destination database. This mode has higher security but lower execution efficiency than the fast mode.
   * 
   * @example
   * FAST_MODE
   */
  importMode?: string;
  /**
   * @remarks
   * The insert type. Valid values:
   * 
   * - **INSERT**: The database checks the primary key when data is inserted. If a duplicate primary key exists, an error is reported.
   * - **INSERT_IGNORE**: If an identical record already exists in the table, the new data is ignored.
   * - **REPLACE_INTO**: If a row of data already exists in the table based on the primary key or unique index, the existing row is deleted before the new data is inserted.
   * 
   * > If **FileType** is set to **CSV**, this parameter is required.
   * 
   * @example
   * INSERT
   */
  insertType?: string;
  /**
   * @remarks
   * The attachment key of the rollback SQL statement. You can call the [GetUserUploadFileJob](https://help.aliyun.com/document_detail/206069.html) operation to obtain the value of this parameter.
   * 
   * > If **RollbackSqlType** is set to **ATTACHMENT**, this parameter is required.
   * 
   * @example
   * rollback.sql
   */
  rollbackAttachmentName?: string;
  /**
   * @remarks
   * The rollback SQL statement.
   * > If **RollbackSqlType** is set to **TEXT**, this parameter is required.
   * 
   * @example
   * empty
   */
  rollbackSQL?: string;
  /**
   * @remarks
   * The submission method of the rollback SQL statement. Valid values:
   * - **TEXT**: Text.
   * - **ATTACHMENT**: Attachment.
   * 
   * @example
   * TEXT
   */
  rollbackSqlType?: string;
  /**
   * @remarks
   * The name of the destination table to which data in the CSV file is imported.
   * > If **FileType** is set to **CSV**, this parameter is required.
   * 
   * @example
   * Table_text
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      attachmentName: 'AttachmentName',
      classify: 'Classify',
      csvFirstRowIsColumnDef: 'CsvFirstRowIsColumnDef',
      dbItemList: 'DbItemList',
      execMode: 'ExecMode',
      fileEncoding: 'FileEncoding',
      fileType: 'FileType',
      ignoreError: 'IgnoreError',
      importMode: 'ImportMode',
      insertType: 'InsertType',
      rollbackAttachmentName: 'RollbackAttachmentName',
      rollbackSQL: 'RollbackSQL',
      rollbackSqlType: 'RollbackSqlType',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachmentName: 'string',
      classify: 'string',
      csvFirstRowIsColumnDef: 'boolean',
      dbItemList: { 'type': 'array', 'itemType': CreateDataImportOrderRequestParamDbItemList },
      execMode: 'string',
      fileEncoding: 'string',
      fileType: 'string',
      ignoreError: 'boolean',
      importMode: 'string',
      insertType: 'string',
      rollbackAttachmentName: 'string',
      rollbackSQL: 'string',
      rollbackSqlType: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dbItemList)) {
      $dara.Model.validateArray(this.dbItemList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDataImportOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The attachment key of the ticket, which is used to supplement the ticket information. You can call the [GetUserUploadFileJob](https://help.aliyun.com/document_detail/206069.html) operation to obtain the value of this parameter.
   * 
   * @example
   * order_attachment.txt
   */
  attachmentKey?: string;
  /**
   * @remarks
   * The business background of the data import, which helps reduce communication costs.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  comment?: string;
  /**
   * @remarks
   * The ticket parameters.
   * 
   * This parameter is required.
   */
  param?: CreateDataImportOrderRequestParam;
  /**
   * @remarks
   * The UID of the Alibaba Cloud account that actually calls the API operation.
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * The list of relevant users.
   */
  relatedUserList?: number[];
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      attachmentKey: 'AttachmentKey',
      comment: 'Comment',
      param: 'Param',
      realLoginUserUid: 'RealLoginUserUid',
      relatedUserList: 'RelatedUserList',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachmentKey: 'string',
      comment: 'string',
      param: CreateDataImportOrderRequestParam,
      realLoginUserUid: 'string',
      relatedUserList: { 'type': 'array', 'itemType': 'number' },
      tid: 'number',
    };
  }

  validate() {
    if(this.param && typeof (this.param as any).validate === 'function') {
      (this.param as any).validate();
    }
    if(Array.isArray(this.relatedUserList)) {
      $dara.Model.validateArray(this.relatedUserList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

