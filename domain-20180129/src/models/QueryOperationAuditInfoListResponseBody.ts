// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryOperationAuditInfoListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The information to be reviewed.
   * 
   * @example
   * {"regType":1,"registrantName":"Zhang San","telephone":"1390123****","account":"username@example.com","reason":1,"remark":"Lost account"}
   */
  auditInfo?: string;
  /**
   * @remarks
   * The audit status. Valid values:
   * 
   * - **0**: Pending information completion.
   * - **1**, **2**, **3**, **4**: Under review.
   * - **5**: Review failed.
   * - **6**: Review succeeded.
   * - **7**: Review canceled.
   * 
   * @example
   * 1
   */
  auditStatus?: number;
  /**
   * @remarks
   * The audit type. Valid values:
   * 
   * **1**: Offline domain name transfer.
   * 
   * @example
   * 1
   */
  auditType?: number;
  /**
   * @remarks
   * The name of the audited business.
   * 
   * @example
   * Offline transfer of domain names such as example.com
   */
  businessName?: string;
  /**
   * @remarks
   * The time when the record was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1581919010101
   */
  createTime?: number;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.com,aliyundoc.com
   */
  domainName?: string;
  /**
   * @remarks
   * The ID of the audit record.
   * 
   * @example
   * 1
   */
  id?: number;
  /**
   * @remarks
   * The audit remark.
   * 
   * @example
   * Under review
   */
  remark?: string;
  /**
   * @remarks
   * The time when the record was updated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1581919010101
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      auditInfo: 'AuditInfo',
      auditStatus: 'AuditStatus',
      auditType: 'AuditType',
      businessName: 'BusinessName',
      createTime: 'CreateTime',
      domainName: 'DomainName',
      id: 'Id',
      remark: 'Remark',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditInfo: 'string',
      auditStatus: 'number',
      auditType: 'number',
      businessName: 'string',
      createTime: 'number',
      domainName: 'string',
      id: 'number',
      remark: 'string',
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

export class QueryOperationAuditInfoListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 2
   */
  currentPageNum?: number;
  /**
   * @remarks
   * The audit data.
   */
  data?: QueryOperationAuditInfoListResponseBodyData[];
  /**
   * @remarks
   * Indicates whether a next page exists.
   * 
   * @example
   * true
   */
  nextPage?: boolean;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Indicates whether a previous page exists.
   * 
   * @example
   * true
   */
  prePage?: boolean;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9DFCF6F8-243C-40EC-8035-4B12FEFD7D48
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 199
   */
  totalItemNum?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 10
   */
  totalPageNum?: number;
  static names(): { [key: string]: string } {
    return {
      currentPageNum: 'CurrentPageNum',
      data: 'Data',
      nextPage: 'NextPage',
      pageSize: 'PageSize',
      prePage: 'PrePage',
      requestId: 'RequestId',
      totalItemNum: 'TotalItemNum',
      totalPageNum: 'TotalPageNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPageNum: 'number',
      data: { 'type': 'array', 'itemType': QueryOperationAuditInfoListResponseBodyData },
      nextPage: 'boolean',
      pageSize: 'number',
      prePage: 'boolean',
      requestId: 'string',
      totalItemNum: 'number',
      totalPageNum: 'number',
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

