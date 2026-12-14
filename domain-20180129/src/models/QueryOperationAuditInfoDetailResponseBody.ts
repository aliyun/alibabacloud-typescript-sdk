// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryOperationAuditInfoDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The audit information.
   * 
   * @example
   * {"regType":1,"registrantName":"Zhang San","telephone":"1390123****","account":"username@example.com","reason":1,"remark":"Account lost"}
   */
  auditInfo?: string;
  /**
   * @remarks
   * The audit status. Valid values:
   * - **0**: Pending supplementary information.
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
   * The time when the record was created. This value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1581919010100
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
  id?: string;
  /**
   * @remarks
   * The audit remark.
   * 
   * @example
   * Approved
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 9DFCF6F8-243C-40EC-8035-4B12FEFD7D1L
   */
  requestId?: string;
  /**
   * @remarks
   * The time when the record was updated. This value is a UNIX timestamp in milliseconds.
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
      requestId: 'RequestId',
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
      id: 'string',
      remark: 'string',
      requestId: 'string',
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

