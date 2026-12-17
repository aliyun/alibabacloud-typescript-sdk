// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVideoAutoFlipJobRequest extends $dara.Model {
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1. An explicit null value is invalid. The offset, which is calculated by using the formula (PageNumber - 1) × PageSize, cannot exceed 2147483647. Minimum value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 20. An explicit null value is invalid. Valid values: 1 to 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Filters tasks by status. Valid values: CREATED, EXECUTING, FINISHED, and FAILED. The value is case-insensitive, and leading and trailing spaces are ignored. If you do not specify this parameter or leave it empty, all tasks are queried. The value cannot contain control characters and can be up to 32 characters in length.
   * 
   * @example
   * FINISHED
   */
  status?: string;
  /**
   * @remarks
   * The optional language for displaying error messages, such as zh-CN or en-US. This parameter only affects the displayed text and does not change the error code or task status.
   * 
   * @example
   * zh-CN
   */
  yikeLang?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      status: 'Status',
      yikeLang: 'YikeLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      status: 'string',
      yikeLang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

