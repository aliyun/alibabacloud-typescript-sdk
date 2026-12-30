// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEdgeEvidenceResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The inference confidence of the lineage relationship. HIGH indicates high confidence, and LOW indicates low confidence.
   * 
   * @example
   * HIGH
   */
  confidence?: string;
  /**
   * @remarks
   * The level of the lineage relationship. TABLE indicates the table level, and COLUMN indicates the column level.
   * 
   * @example
   * TABLE
   */
  edgeType?: string;
  /**
   * @remarks
   * The time when the evidence was generated. The format is yyyy-MM-dd HH:mm:ss.SSS, accurate to milliseconds.
   * 
   * @example
   * 2026-08-06 12:34:56.789
   */
  eventTime?: string;
  /**
   * @remarks
   * The process ID of the lineage evidence. You can use this ID to call GetLineageEvidence to query the original SQL statement.
   * 
   * @example
   * 202608061234567890
   */
  processId?: string;
  /**
   * @remarks
   * The type of SQL operation that generated the lineage relationship. For example, INSERT_SELECT indicates that query results are written to the target table.
   * 
   * @example
   * INSERT_SELECT
   */
  sqlOperation?: string;
  /**
   * @remarks
   * The time when the record was last written. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1785990900000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      confidence: 'Confidence',
      edgeType: 'EdgeType',
      eventTime: 'EventTime',
      processId: 'ProcessId',
      sqlOperation: 'SqlOperation',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confidence: 'string',
      edgeType: 'string',
      eventTime: 'string',
      processId: 'string',
      sqlOperation: 'string',
      updateTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEdgeEvidenceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of evidence records on the current page, sorted in descending lexicographical order of ProcessId.
   */
  items?: ListEdgeEvidenceResponseBodyDataItems[];
  /**
   * @remarks
   * The cursor for the next page. Pass this value to AfterProcessId to continue the query. This field is empty when no more pages are available.
   * 
   * @example
   * 202608061200000001
   */
  nextProcessId?: string;
  /**
   * @remarks
   * The canonical physical identifier of the source object.
   * 
   * @example
   * TABLE.adb.123456
   */
  sourceObjectName?: string;
  /**
   * @remarks
   * The canonical physical identifier of the target object.
   * 
   * @example
   * TABLE.adb.654321
   */
  targetObjectName?: string;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      nextProcessId: 'NextProcessId',
      sourceObjectName: 'SourceObjectName',
      targetObjectName: 'TargetObjectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListEdgeEvidenceResponseBodyDataItems },
      nextProcessId: 'string',
      sourceObjectName: 'string',
      targetObjectName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEdgeEvidenceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The lineage evidence and pagination cursor between the specified source object and target object.
   */
  data?: ListEdgeEvidenceResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListEdgeEvidenceResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

