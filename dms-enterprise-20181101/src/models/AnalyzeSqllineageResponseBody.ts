// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AnalyzeSQLLineageResponseBodyLineageResultLineagesProcessDetail extends $dara.Model {
  /**
   * @remarks
   * The calculation method. Valid values:
   * - **DIRECT**: No function or expression is used for processing.
   * - **EXPR**: A function or expression is used for processing.
   * 
   * @example
   * DIRECT
   */
  calWay?: string;
  /**
   * @remarks
   * The SQL snippet for field processing.
   * 
   * @example
   * dmstest.b.id
   */
  code?: string;
  static names(): { [key: string]: string } {
    return {
      calWay: 'CalWay',
      code: 'Code',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calWay: 'string',
      code: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AnalyzeSQLLineageResponseBodyLineageResultLineages extends $dara.Model {
  /**
   * @remarks
   * The destination.
   * 
   * @example
   * dmstest.a.id
   */
  dst?: string;
  /**
   * @remarks
   * The type of the lineage relationship. Valid values:
   * - **FIELD_DEPEND_FIELD**: Field-to-field dependency.
   * - **TABLE_DEPEND_TABLE**: Table-to-table dependency.
   * - **FIELD_INFLU_TABLE**: Field-to-table impact.
   * - **FIELD_INFLU_FIELD**: Field-to-field impact.
   * - **TABLE_INFLU_FIELD**: Table-to-field impact.
   * - **FIELD_JOIN_FIELD**: Field-to-field join.
   * 
   * @example
   * FIELD_DEPEND_FIELD
   */
  lineageType?: string;
  /**
   * @remarks
   * The operation type, which indicates the location where the lineage is generated. For example, if the operation type is SELECT, it indicates that the lineage relationship originates from a SELECT statement.
   * 
   * > This field is an extended field and is not currently used.
   * 
   * @example
   * SELECT
   */
  operType?: string;
  /**
   * @remarks
   * The processing details. This parameter is available only for field-to-field dependencies (FIELD_DEPEND_FIELD).
   */
  processDetail?: AnalyzeSQLLineageResponseBodyLineageResultLineagesProcessDetail;
  /**
   * @remarks
   * The source.
   * 
   * @example
   * dmstest.b.id
   */
  src?: string;
  static names(): { [key: string]: string } {
    return {
      dst: 'Dst',
      lineageType: 'LineageType',
      operType: 'OperType',
      processDetail: 'ProcessDetail',
      src: 'Src',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dst: 'string',
      lineageType: 'string',
      operType: 'string',
      processDetail: AnalyzeSQLLineageResponseBodyLineageResultLineagesProcessDetail,
      src: 'string',
    };
  }

  validate() {
    if(this.processDetail && typeof (this.processDetail as any).validate === 'function') {
      (this.processDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AnalyzeSQLLineageResponseBodyLineageResultObjectMetadataFields extends $dara.Model {
  /**
   * @remarks
   * The name of the field.
   * 
   * @example
   * dmstest.a.id
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AnalyzeSQLLineageResponseBodyLineageResultObjectMetadata extends $dara.Model {
  /**
   * @remarks
   * The list of fields.
   */
  fields?: AnalyzeSQLLineageResponseBodyLineageResultObjectMetadataFields[];
  /**
   * @remarks
   * The name of the object.
   * 
   * @example
   * a
   */
  name?: string;
  /**
   * @remarks
   * The source from which the metadata is obtained. Valid values:
   * - **DDL**: The metadata definitions of databases and tables parsed from SQL statements or collected by DMS.
   * - **LINEAGE**: The results parsed from lineage analysis.
   * 
   * @example
   * DDL
   */
  source?: string;
  /**
   * @remarks
   * The object type. Valid values:
   * - **TABLE**: Table.
   * - **VIEW**: View.
   * - **TMP_TABLE**: Temporary table.
   * 
   * @example
   * TABLE
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      fields: 'Fields',
      name: 'Name',
      source: 'Source',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fields: { 'type': 'array', 'itemType': AnalyzeSQLLineageResponseBodyLineageResultObjectMetadataFields },
      name: 'string',
      source: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.fields)) {
      $dara.Model.validateArray(this.fields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AnalyzeSQLLineageResponseBodyLineageResult extends $dara.Model {
  /**
   * @remarks
   * The list of lineage relationship details.
   */
  lineages?: AnalyzeSQLLineageResponseBodyLineageResultLineages[];
  /**
   * @remarks
   * The metadata information of tables and fields.
   */
  objectMetadata?: AnalyzeSQLLineageResponseBodyLineageResultObjectMetadata[];
  static names(): { [key: string]: string } {
    return {
      lineages: 'Lineages',
      objectMetadata: 'ObjectMetadata',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lineages: { 'type': 'array', 'itemType': AnalyzeSQLLineageResponseBodyLineageResultLineages },
      objectMetadata: { 'type': 'array', 'itemType': AnalyzeSQLLineageResponseBodyLineageResultObjectMetadata },
    };
  }

  validate() {
    if(Array.isArray(this.lineages)) {
      $dara.Model.validateArray(this.lineages);
    }
    if(Array.isArray(this.objectMetadata)) {
      $dara.Model.validateArray(this.objectMetadata);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AnalyzeSQLLineageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned if the request fails.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The result set of the SQL lineage relationships.
   */
  lineageResult?: AnalyzeSQLLineageResponseBodyLineageResult;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * B4B07137-F6AE-4756-8474-7F92BB6C4E04
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      lineageResult: 'LineageResult',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      lineageResult: AnalyzeSQLLineageResponseBodyLineageResult,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.lineageResult && typeof (this.lineageResult as any).validate === 'function') {
      (this.lineageResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

