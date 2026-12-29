// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentsRequest extends $dara.Model {
  /**
   * @remarks
   * 页码，从1开始
   * 
   * This parameter is required.
   */
  pageNumber?: number;
  /**
   * @remarks
   * 每页条数
   * 
   * This parameter is required.
   */
  pageSize?: number;
  /**
   * @remarks
   * 产品code过滤，JSON数组字符串，如["mysql","rds"]
   */
  productCode?: string;
  /**
   * @remarks
   * 地域code过滤，JSON数组字符串，如["cn-hangzhou"]
   */
  regionCode?: string;
  /**
   * @remarks
   * 开始时间过滤，毫秒时间戳的JSON数组字符串，如[1757064536000]
   */
  startTime?: string;
  /**
   * @remarks
   * 状态过滤，JSON数组字符串，1处理中，2已完成，如[1,2]
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      productCode: 'ProductCode',
      regionCode: 'RegionCode',
      startTime: 'StartTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      productCode: 'string',
      regionCode: 'string',
      startTime: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

