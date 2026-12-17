// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LeadsListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the assigned employee. Only exact match is supported.
   * 
   * @example
   * 234322
   */
  assignedEmpId?: string;
  /**
   * @remarks
   * The account association type. Valid values:
   * - 1: Cloud lead
   * - 2: MaaS lead
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
  /**
   * @remarks
   * The customer name. Fuzzy match is supported.
   * 
   * @example
   * XXXX有限公司
   */
  customerName?: string;
  /**
   * @remarks
   * The end of the creation time range. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1796731012000
   */
  gmtCreateEnd?: number;
  /**
   * @remarks
   * The start of the creation time range. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1796731012000
   */
  gmtCreateStart?: number;
  /**
   * @remarks
   * The end of the protection period expiration time range. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1796731012000
   */
  gmtProtectionEndEnd?: number;
  /**
   * @remarks
   * The start of the protection period expiration time range. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1796731012000
   */
  gmtProtectionEndStart?: number;
  /**
   * @remarks
   * The lead name. Fuzzy match is supported.
   * 
   * @example
   * MaaS-近30天在百炼有较多调用次数-企业
   */
  leadsName?: string;
  /**
   * @remarks
   * The lead status. Valid values:
   * - 1: Pending
   * - 2: Following up
   * - 3: Not interested
   * - 4: Interested
   * 
   * @example
   * 2
   */
  leadsStatus?: number;
  /**
   * @remarks
   * The lead tag. Only exact match is supported.
   * 
   * @example
   * Maas
   */
  leadsTag?: string;
  /**
   * @remarks
   * The sort order. Valid values: ASC and DESC.
   * 
   * @example
   * DESC
   */
  orderDirection?: string;
  /**
   * @remarks
   * The field used for sorting. Supported fields: gmtCreate, gmtProtectionEnd, and gmtLastOperate.
   * 
   * @example
   * GmtCreate
   */
  orderField?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 20.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      assignedEmpId: 'AssignedEmpId',
      businessRelationType: 'BusinessRelationType',
      customerName: 'CustomerName',
      gmtCreateEnd: 'GmtCreateEnd',
      gmtCreateStart: 'GmtCreateStart',
      gmtProtectionEndEnd: 'GmtProtectionEndEnd',
      gmtProtectionEndStart: 'GmtProtectionEndStart',
      leadsName: 'LeadsName',
      leadsStatus: 'LeadsStatus',
      leadsTag: 'LeadsTag',
      orderDirection: 'OrderDirection',
      orderField: 'OrderField',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assignedEmpId: 'string',
      businessRelationType: 'number',
      customerName: 'string',
      gmtCreateEnd: 'number',
      gmtCreateStart: 'number',
      gmtProtectionEndEnd: 'number',
      gmtProtectionEndStart: 'number',
      leadsName: 'string',
      leadsStatus: 'number',
      leadsTag: 'string',
      orderDirection: 'string',
      orderField: 'string',
      pageNo: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

