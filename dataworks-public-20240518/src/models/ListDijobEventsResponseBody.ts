// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDIJobEventsResponseBodyPagingInfoDIJobEvent extends $dara.Model {
  /**
   * @remarks
   * The processing result of the DDL event. Valid values: Critical, Ignore, Normal, and Warning.
   * 
   * @example
   * Ignore
   */
  action?: string;
  /**
   * @remarks
   * The notification method of the alert. Valid values: Phone, Mail, Sms, Ding, and Webhook.
   * 
   * @example
   * Phone
   */
  channels?: string;
  /**
   * @remarks
   * The creation time. The value is a 10-digit UNIX timestamp, such as `1663573162`.
   * 
   * @example
   * 1663573162
   */
  createTime?: string;
  /**
   * @remarks
   * The details of the alert.
   * 
   * @example
   * Data integration synchronization task exception: Level: WARNING, DataWorks workspace name:** [Region: cn-shanghai], Task name:**, Alert rule: Business latency, aggregator:avg [**] for 5 minutes, service maybe abnormal
   */
  detail?: string;
  /**
   * @remarks
   * The DDL statement of the destination table.
   * 
   * @example
   * alter table table2 ***
   */
  dstSql?: string;
  /**
   * @remarks
   * The name of the destination table.
   * 
   * @example
   * table2
   */
  dstTable?: string;
  /**
   * @remarks
   * The error log of the failover.
   * 
   * @example
   * 2024-05-29 15:11:31,377 [main] INFO com.*.**.di.core.metrics.:21 []  {****} 
   * 2024-05-29 15:11:31,384 [main] INFO *.aliyun.*.di.*.*.metrics.*:27 [] - Open MarioDiReporter 
   * 2024-05-29 15:11:33,248 [flink-akka.*.*-dispatcher-17] INFO
   */
  failoverMessage?: string;
  /**
   * @remarks
   * The unique ID of the event.
   * 
   * @example
   * 1
   */
  id?: string;
  /**
   * @remarks
   * The severity of the alert. Valid values: Warning and Critical.
   * 
   * @example
   * Warning
   */
  severity?: string;
  /**
   * @remarks
   * The DDL statement of the source table.
   * 
   * @example
   * alter table table1 ***
   */
  srcSql?: string;
  /**
   * @remarks
   * The name of the source table.
   * 
   * @example
   * table1
   */
  srcTable?: string;
  /**
   * @remarks
   * The sending status of the alert. Valid values: Success, Fail, and Silence.
   * 
   * @example
   * Success
   */
  status?: string;
  /**
   * @remarks
   * The alert event type. Valid values:
   * - Heartbeat: Task heartbeat alert.
   * - Delay: Task latency alert.
   * - FailoverCount: Failover count alert.
   * - DdlReport: DDL notification.
   * - ResourceUtilization: Resource group utilization.
   * 
   * @example
   * Delay
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      channels: 'Channels',
      createTime: 'CreateTime',
      detail: 'Detail',
      dstSql: 'DstSql',
      dstTable: 'DstTable',
      failoverMessage: 'FailoverMessage',
      id: 'Id',
      severity: 'Severity',
      srcSql: 'SrcSql',
      srcTable: 'SrcTable',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      channels: 'string',
      createTime: 'string',
      detail: 'string',
      dstSql: 'string',
      dstTable: 'string',
      failoverMessage: 'string',
      id: 'string',
      severity: 'string',
      srcSql: 'string',
      srcTable: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDIJobEventsResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The array of events.
   */
  DIJobEvent?: ListDIJobEventsResponseBodyPagingInfoDIJobEvent[];
  /**
   * @remarks
   * The page number of the returned data.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries that meet the conditions.
   * 
   * @example
   * 2524
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      DIJobEvent: 'DIJobEvent',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DIJobEvent: { 'type': 'array', 'itemType': ListDIJobEventsResponseBodyPagingInfoDIJobEvent },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.DIJobEvent)) {
      $dara.Model.validateArray(this.DIJobEvent);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDIJobEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pagingInfo?: ListDIJobEventsResponseBodyPagingInfo;
  /**
   * @remarks
   * The ID of the request. You can use the ID to locate logs and troubleshoot issues.
   * 
   * @example
   * 645F6D68-9C29-5961-80B1-BDD4****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pagingInfo: 'PagingInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pagingInfo: ListDIJobEventsResponseBodyPagingInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pagingInfo && typeof (this.pagingInfo as any).validate === 'function') {
      (this.pagingInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

