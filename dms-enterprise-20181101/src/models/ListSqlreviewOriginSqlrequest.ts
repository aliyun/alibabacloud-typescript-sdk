// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSQLReviewOriginSQLRequestOrderActionDetailPage extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class ListSQLReviewOriginSQLRequestOrderActionDetail extends $dara.Model {
  /**
   * @remarks
   * The check result. Valid values:
   * - **new**: waiting for analysis
   * - **unknown**: parsing exception
   * - **check_not_pass**: check failed
   * - **check_pass**: check passed
   * - **force_pass**: manually approved
   * - **force_not_pass**: manually rejected
   * 
   * @example
   * check_not_pass
   */
  checkStatusResult?: string;
  /**
   * @remarks
   * The ID of the reviewed file.
   * 
   * @example
   * 85****
   */
  fileId?: number;
  /**
   * @remarks
   * The pagination parameters.
   */
  page?: ListSQLReviewOriginSQLRequestOrderActionDetailPage;
  /**
   * @remarks
   * The SQL review optimization suggestions. Valid values:
   * - **MUST_IMPROVE**: must be improved
   * - **POTENTIAL_ISSUE**: potential issue
   * - **SUGGEST_IMPROVE**: suggested improvement
   * - **USE_DMS_TOOLKIT**: use lock-free structure change
   * - **USE_DMS_DML_UNLOCK**: use lock-free data change
   * - **TABLE_INDEX_SUGGEST**: index recommendation
   * 
   * @example
   * MUST_IMPROVE
   */
  SQLReviewResult?: string;
  static names(): { [key: string]: string } {
    return {
      checkStatusResult: 'CheckStatusResult',
      fileId: 'FileId',
      page: 'Page',
      SQLReviewResult: 'SQLReviewResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkStatusResult: 'string',
      fileId: 'number',
      page: ListSQLReviewOriginSQLRequestOrderActionDetailPage,
      SQLReviewResult: 'string',
    };
  }

  validate() {
    if(this.page && typeof (this.page as any).validate === 'function') {
      (this.page as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSQLReviewOriginSQLRequest extends $dara.Model {
  /**
   * @remarks
   * The ticket parameters (filter conditions).
   */
  orderActionDetail?: ListSQLReviewOriginSQLRequestOrderActionDetail;
  /**
   * @remarks
   * The ID of the SQL review ticket. You can call the [CreateSQLReviewOrder](https://help.aliyun.com/document_detail/257777.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 903****
   */
  orderId?: number;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain this parameter.
   * 
   * @example
   * 233***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      orderActionDetail: 'OrderActionDetail',
      orderId: 'OrderId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderActionDetail: ListSQLReviewOriginSQLRequestOrderActionDetail,
      orderId: 'number',
      tid: 'number',
    };
  }

  validate() {
    if(this.orderActionDetail && typeof (this.orderActionDetail as any).validate === 'function') {
      (this.orderActionDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

