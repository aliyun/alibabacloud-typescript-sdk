// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLineageEdgesResponseBodyDataDownstream extends $dara.Model {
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
   * The estimated cumulative number of historical evidence records for the relationship. Retries or replays may cause duplicate counting. The RecentSeconds parameter does not affect this value.
   * 
   * @example
   * 12
   */
  evidenceCount?: number;
  /**
   * @remarks
   * The time when the last lineage event occurred for the relationship. The time is in the yyyy-MM-dd HH:mm:ss.SSS format, accurate to milliseconds.
   * 
   * @example
   * 2026-08-06 12:34:56.789
   */
  lastEventTime?: string;
  /**
   * @remarks
   * The name of the catalog to which the source object belongs.
   * 
   * @example
   * adb
   */
  sourceCatalog?: string;
  /**
   * @remarks
   * The canonical physical identifier of the source object. This value can be used as the SourceObjectName parameter in the ListEdgeEvidence operation.
   * 
   * @example
   * TABLE.adb.123456
   */
  sourceObjectName?: string;
  /**
   * @remarks
   * The name of the database to which the source object belongs.
   * 
   * @example
   * sales
   */
  sourceSchema?: string;
  /**
   * @remarks
   * The name of the table or view corresponding to the source object.
   * 
   * @example
   * orders
   */
  sourceTable?: string;
  /**
   * @remarks
   * The name of the catalog to which the target object belongs.
   * 
   * @example
   * adb
   */
  targetCatalog?: string;
  /**
   * @remarks
   * The canonical physical identifier of the target object. This value can be used as the TargetObjectName parameter in the ListEdgeEvidence operation.
   * 
   * @example
   * TABLE.adb.654321
   */
  targetObjectName?: string;
  /**
   * @remarks
   * The name of the database to which the target object belongs.
   * 
   * @example
   * sales
   */
  targetSchema?: string;
  /**
   * @remarks
   * The name of the table or view corresponding to the target object.
   * 
   * @example
   * order_summary
   */
  targetTable?: string;
  /**
   * @remarks
   * The time when the record was last written. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1785990900000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      edgeType: 'EdgeType',
      evidenceCount: 'EvidenceCount',
      lastEventTime: 'LastEventTime',
      sourceCatalog: 'SourceCatalog',
      sourceObjectName: 'SourceObjectName',
      sourceSchema: 'SourceSchema',
      sourceTable: 'SourceTable',
      targetCatalog: 'TargetCatalog',
      targetObjectName: 'TargetObjectName',
      targetSchema: 'TargetSchema',
      targetTable: 'TargetTable',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edgeType: 'string',
      evidenceCount: 'number',
      lastEventTime: 'string',
      sourceCatalog: 'string',
      sourceObjectName: 'string',
      sourceSchema: 'string',
      sourceTable: 'string',
      targetCatalog: 'string',
      targetObjectName: 'string',
      targetSchema: 'string',
      targetTable: 'string',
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

export class GetLineageEdgesResponseBodyDataUpstream extends $dara.Model {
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
   * The estimated cumulative number of historical evidence records for the relationship. Retries or replays may cause duplicate counting. The RecentSeconds parameter does not affect this value.
   * 
   * @example
   * 12
   */
  evidenceCount?: number;
  /**
   * @remarks
   * The time when the last lineage event occurred for the relationship. The time is in the yyyy-MM-dd HH:mm:ss.SSS format, accurate to milliseconds.
   * 
   * @example
   * 2026-08-06 12:34:56.789
   */
  lastEventTime?: string;
  /**
   * @remarks
   * The name of the catalog to which the source object belongs.
   * 
   * @example
   * adb
   */
  sourceCatalog?: string;
  /**
   * @remarks
   * The canonical physical identifier of the source object. This value can be used as the SourceObjectName parameter in the ListEdgeEvidence operation.
   * 
   * @example
   * TABLE.adb.100001
   */
  sourceObjectName?: string;
  /**
   * @remarks
   * The name of the database to which the source object belongs.
   * 
   * @example
   * sales
   */
  sourceSchema?: string;
  /**
   * @remarks
   * The name of the table or view corresponding to the source object.
   * 
   * @example
   * order_events
   */
  sourceTable?: string;
  /**
   * @remarks
   * The name of the catalog to which the target object belongs.
   * 
   * @example
   * adb
   */
  targetCatalog?: string;
  /**
   * @remarks
   * The canonical physical identifier of the target object. This value can be used as the TargetObjectName parameter in the ListEdgeEvidence operation.
   * 
   * @example
   * TABLE.adb.123456
   */
  targetObjectName?: string;
  /**
   * @remarks
   * The name of the database to which the target object belongs.
   * 
   * @example
   * sales
   */
  targetSchema?: string;
  /**
   * @remarks
   * The name of the table or view corresponding to the target object.
   * 
   * @example
   * orders
   */
  targetTable?: string;
  /**
   * @remarks
   * The time when the record was last written. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1785990900000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      edgeType: 'EdgeType',
      evidenceCount: 'EvidenceCount',
      lastEventTime: 'LastEventTime',
      sourceCatalog: 'SourceCatalog',
      sourceObjectName: 'SourceObjectName',
      sourceSchema: 'SourceSchema',
      sourceTable: 'SourceTable',
      targetCatalog: 'TargetCatalog',
      targetObjectName: 'TargetObjectName',
      targetSchema: 'TargetSchema',
      targetTable: 'TargetTable',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edgeType: 'string',
      evidenceCount: 'number',
      lastEventTime: 'string',
      sourceCatalog: 'string',
      sourceObjectName: 'string',
      sourceSchema: 'string',
      sourceTable: 'string',
      targetCatalog: 'string',
      targetObjectName: 'string',
      targetSchema: 'string',
      targetTable: 'string',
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

export class GetLineageEdgesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of direct downstream relationships. The source object of each relationship is the object queried in this request.
   */
  downstream?: GetLineageEdgesResponseBodyDataDownstream[];
  /**
   * @remarks
   * The canonical physical identifier of the lineage object queried in this request.
   * 
   * @example
   * TABLE.adb.123456
   */
  objectName?: string;
  /**
   * @remarks
   * The object type. TABLE indicates a table, TABLE_COLUMN indicates a column in a table, VIEW indicates a view, and VIEW_COLUMN indicates a column in a view.
   * 
   * @example
   * TABLE
   */
  objectType?: string;
  /**
   * @remarks
   * The list of direct upstream relationships. The target object of each relationship is the object queried in this request.
   */
  upstream?: GetLineageEdgesResponseBodyDataUpstream[];
  static names(): { [key: string]: string } {
    return {
      downstream: 'Downstream',
      objectName: 'ObjectName',
      objectType: 'ObjectType',
      upstream: 'Upstream',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downstream: { 'type': 'array', 'itemType': GetLineageEdgesResponseBodyDataDownstream },
      objectName: 'string',
      objectType: 'string',
      upstream: { 'type': 'array', 'itemType': GetLineageEdgesResponseBodyDataUpstream },
    };
  }

  validate() {
    if(Array.isArray(this.downstream)) {
      $dara.Model.validateArray(this.downstream);
    }
    if(Array.isArray(this.upstream)) {
      $dara.Model.validateArray(this.upstream);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLineageEdgesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The lineage relationships of the current object and its direct upstream and downstream objects.
   */
  data?: GetLineageEdgesResponseBodyData;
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
      data: GetLineageEdgesResponseBodyData,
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

