// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCompaniesRequest extends $dara.Model {
  /**
   * @remarks
   * The company ID.
   * 
   * @example
   * 51001
   */
  companyId?: number;
  /**
   * @remarks
   * The current page number. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The search keyword, such as the company name, province, country code, or city.
   * 
   * @example
   * test
   */
  keyword?: string;
  /**
   * @remarks
   * The number of contacts to display on each page during paging.
   * 
   * @example
   * 20
   */
  showSize?: number;
  static names(): { [key: string]: string } {
    return {
      companyId: 'CompanyId',
      currentPage: 'CurrentPage',
      keyword: 'Keyword',
      showSize: 'ShowSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      companyId: 'number',
      currentPage: 'number',
      keyword: 'string',
      showSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

