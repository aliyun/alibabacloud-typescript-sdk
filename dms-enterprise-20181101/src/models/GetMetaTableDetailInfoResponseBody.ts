// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMetaTableDetailInfoResponseBodyDetailInfoColumnList extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the column auto-increments. Valid values:
   * 
   * - `true`: The column auto-increments.
   * 
   * - `false`: The column does not auto-increment.
   * 
   * @example
   * true
   */
  autoIncrement?: boolean;
  /**
   * @remarks
   * The column ID.
   * 
   * @example
   * 191234849
   */
  columnId?: string;
  /**
   * @remarks
   * The column name.
   * 
   * @example
   * id
   */
  columnName?: string;
  /**
   * @remarks
   * The data type of the column, such as `Bigint`, `Int`, or `Varchar`.
   * 
   * @example
   * bigint(20) unsigned
   */
  columnType?: string;
  /**
   * @remarks
   * The length of the data in the column.
   * 
   * @example
   * 0
   */
  dataLength?: number;
  /**
   * @remarks
   * The precision of the column, which is the total number of digits in a numeric value.
   * 
   * @example
   * 0
   */
  dataPrecision?: number;
  /**
   * @remarks
   * The scale of the column, which is the number of digits to the right of the decimal point.
   * 
   * @example
   * 0
   */
  dataScale?: number;
  /**
   * @remarks
   * The column description.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether the column can contain null values. Valid values:
   * 
   * - `true`: The column can contain null values.
   * 
   * - `false`: The column cannot contain null values.
   * 
   * @example
   * false
   */
  nullable?: boolean;
  /**
   * @remarks
   * The position of the column in the table.
   * 
   * @example
   * 1
   */
  position?: string;
  static names(): { [key: string]: string } {
    return {
      autoIncrement: 'AutoIncrement',
      columnId: 'ColumnId',
      columnName: 'ColumnName',
      columnType: 'ColumnType',
      dataLength: 'DataLength',
      dataPrecision: 'DataPrecision',
      dataScale: 'DataScale',
      description: 'Description',
      nullable: 'Nullable',
      position: 'Position',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoIncrement: 'boolean',
      columnId: 'string',
      columnName: 'string',
      columnType: 'string',
      dataLength: 'number',
      dataPrecision: 'number',
      dataScale: 'number',
      description: 'string',
      nullable: 'boolean',
      position: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMetaTableDetailInfoResponseBodyDetailInfoIndexList extends $dara.Model {
  /**
   * @remarks
   * A list of index columns.
   */
  indexColumns?: string[];
  /**
   * @remarks
   * The index ID.
   * 
   * @example
   * 123
   */
  indexId?: string;
  /**
   * @remarks
   * The index name.
   * 
   * @example
   * PRIMARY
   */
  indexName?: string;
  /**
   * @remarks
   * The type of index, such as `Primary`, `Unique`, or `Normal`.
   * 
   * @example
   * Primary
   */
  indexType?: string;
  /**
   * @remarks
   * Specifies whether the index is unique. Valid values:
   * 
   * - `true`: The index is unique.
   * 
   * - `false`: The index is not unique.
   * 
   * @example
   * false
   */
  unique?: boolean;
  static names(): { [key: string]: string } {
    return {
      indexColumns: 'IndexColumns',
      indexId: 'IndexId',
      indexName: 'IndexName',
      indexType: 'IndexType',
      unique: 'Unique',
    };
  }

  static types(): { [key: string]: any } {
    return {
      indexColumns: { 'type': 'array', 'itemType': 'string' },
      indexId: 'string',
      indexName: 'string',
      indexType: 'string',
      unique: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.indexColumns)) {
      $dara.Model.validateArray(this.indexColumns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMetaTableDetailInfoResponseBodyDetailInfo extends $dara.Model {
  /**
   * @remarks
   * The column list.
   */
  columnList?: GetMetaTableDetailInfoResponseBodyDetailInfoColumnList[];
  /**
   * @remarks
   * The index list.
   */
  indexList?: GetMetaTableDetailInfoResponseBodyDetailInfoIndexList[];
  static names(): { [key: string]: string } {
    return {
      columnList: 'ColumnList',
      indexList: 'IndexList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columnList: { 'type': 'array', 'itemType': GetMetaTableDetailInfoResponseBodyDetailInfoColumnList },
      indexList: { 'type': 'array', 'itemType': GetMetaTableDetailInfoResponseBodyDetailInfoIndexList },
    };
  }

  validate() {
    if(Array.isArray(this.columnList)) {
      $dara.Model.validateArray(this.columnList);
    }
    if(Array.isArray(this.indexList)) {
      $dara.Model.validateArray(this.indexList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMetaTableDetailInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The table details.
   */
  detailInfo?: GetMetaTableDetailInfoResponseBodyDetailInfo;
  /**
   * @remarks
   * The error code that is returned when an error occurs.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message that is returned when an error occurs.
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
   * E881CB2F-DE42-42E5-90EB-8B3173DCB9B9
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      detailInfo: 'DetailInfo',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detailInfo: GetMetaTableDetailInfoResponseBodyDetailInfo,
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.detailInfo && typeof (this.detailInfo as any).validate === 'function') {
      (this.detailInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

