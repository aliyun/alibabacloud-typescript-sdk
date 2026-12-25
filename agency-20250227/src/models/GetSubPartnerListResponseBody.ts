// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSubPartnerListResponseBodySubPartnerList extends $dara.Model {
  /**
   * @remarks
   * The detailed address where the sub-partner is registered.
   * 
   * @example
   * No. xxx, xxx Street
   */
  address?: string;
  /**
   * @remarks
   * The code of the agreement status.
   * 
   * @example
   * ACTIVE_PERIOD
   */
  agreementStatus?: string;
  /**
   * @remarks
   * The description of the agreement status.
   * 
   * @example
   * Active period
   */
  agreementStatusDesc?: string;
  /**
   * @remarks
   * The city where the sub-partner is registered.
   * 
   * @example
   * Hangzhou
   */
  city?: string;
  /**
   * @remarks
   * The name of the sub-partner.
   * 
   * @example
   * xxx Co., Ltd
   */
  companyName?: string;
  /**
   * @remarks
   * The name of the contact.
   * 
   * @example
   * Zhang San
   */
  contact?: string;
  /**
   * @remarks
   * The district where the sub-partner is registered.
   * 
   * @example
   * Xihu District
   */
  district?: string;
  /**
   * @remarks
   * The time when the sub-partner was initially onboarded.
   * 
   * @example
   * 2000-01-01
   */
  joinTime?: string;
  /**
   * @remarks
   * The name of the main account of the sub-partner.
   * 
   * @example
   * xxxxxx Co., Ltd. main account
   */
  masterAccount?: string;
  /**
   * @remarks
   * The UID of the main account of the sub-partner.
   * 
   * @example
   * 123456
   */
  masterUid?: string;
  /**
   * @remarks
   * The PID of the sub-partner.
   * 
   * @example
   * P123456
   */
  pid?: string;
  /**
   * @remarks
   * The province where the sub-partner is registered.
   * 
   * @example
   * Zhejiang Province
   */
  province?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      agreementStatus: 'AgreementStatus',
      agreementStatusDesc: 'AgreementStatusDesc',
      city: 'City',
      companyName: 'CompanyName',
      contact: 'Contact',
      district: 'District',
      joinTime: 'JoinTime',
      masterAccount: 'MasterAccount',
      masterUid: 'MasterUid',
      pid: 'Pid',
      province: 'Province',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      agreementStatus: 'string',
      agreementStatusDesc: 'string',
      city: 'string',
      companyName: 'string',
      contact: 'string',
      district: 'string',
      joinTime: 'string',
      masterAccount: 'string',
      masterUid: 'string',
      pid: 'string',
      province: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSubPartnerListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNo?: string;
  /**
   * @remarks
   * The number of sub-partners returned on each page. Maximum value: 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 100
   */
  pageSize?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 9C14ADFE-DF0A-54D4-8BD5-45D0839246B4
   */
  requestId?: string;
  /**
   * @remarks
   * The list of sub-partners.
   */
  subPartnerList?: GetSubPartnerListResponseBodySubPartnerList[];
  /**
   * @remarks
   * Indicates whether the call was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of entries that meet the query conditions.
   * 
   * @example
   * 10
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      message: 'Message',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      subPartnerList: 'SubPartnerList',
      success: 'Success',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      pageNo: 'string',
      pageSize: 'string',
      requestId: 'string',
      subPartnerList: { 'type': 'array', 'itemType': GetSubPartnerListResponseBodySubPartnerList },
      success: 'boolean',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.subPartnerList)) {
      $dara.Model.validateArray(this.subPartnerList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

