// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasEcsAttachMsgRequest extends $dara.Model {
  /**
   * @remarks
   * The UUID of the ECS asset in Security Center.
   * 
   * This parameter is required.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  ecsUuID?: string;
  /**
   * @remarks
   * The language of the response. Valid values:
   * - zh: Chinese.
   * - en: English.
   * 
   * If you do not specify this parameter or specify another value, Chinese is returned.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of the page to return. Pages start from page 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Valid values: 1 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      ecsUuID: 'EcsUuID',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ecsUuID: 'string',
      lang: 'string',
      pageNumber: 'number',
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

