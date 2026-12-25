// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConsumersRequest extends $dara.Model {
  /**
   * @remarks
   * Searches for continuous text in the consumer description. Leading and trailing spaces and letter cases are ignored. If this parameter is not specified or is empty, the description is not filtered. This condition is intersected with the name, display status, and expiration status filters.
   * 
   * @example
   * Order service
   */
  descriptionLike?: string;
  /**
   * @remarks
   * The expiration status filter. Valid values: Permanent, InEffect, AboutToExpire, and Expired. You can specify multiple values separated by commas to form a union. If you do not specify this parameter, all consumers are queried. This condition is intersected with the name, description, and display status filters.
   * 
   * @example
   * Expired,AboutToExpire
   */
  expireStatus?: string;
  /**
   * @remarks
   * The gateway type filter. Valid values: **AI** and **API**.
   * 
   * @example
   * AI
   */
  gatewayType?: string;
  /**
   * @remarks
   * Specifies whether to return the total count of expiration reminders. Default value: false. The statistics scope is limited only by the current account and the gatewayType parameter.
   * 
   * @example
   * true
   */
  includeExpirationSummary?: boolean;
  /**
   * @remarks
   * Performs a fuzzy search by name.
   * 
   * @example
   * UI-test
   */
  nameLike?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The display status filter. Valid values:
   * - Enabled: Enabled and not expired.
   * - Disabled: Disabled regardless of expiration.
   * - Expired: Enabled and expired.
   * If you do not specify this parameter, all consumers are queried. This condition is intersected with other filter conditions.
   * 
   * @example
   * Enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      descriptionLike: 'descriptionLike',
      expireStatus: 'expireStatus',
      gatewayType: 'gatewayType',
      includeExpirationSummary: 'includeExpirationSummary',
      nameLike: 'nameLike',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      descriptionLike: 'string',
      expireStatus: 'string',
      gatewayType: 'string',
      includeExpirationSummary: 'boolean',
      nameLike: 'string',
      pageNumber: 'number',
      pageSize: 'number',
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

