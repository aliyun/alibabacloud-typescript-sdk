// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionEstimateSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The number of days of inactivity before data is transitioned to long-term storage. A value of -1 indicates that this rule is disabled. At least one rule must be enabled for estimation.
   * 
   * This parameter is required.
   * 
   * @example
   * 180
   */
  dayToLongTerm?: number;
  /**
   * @remarks
   * The number of days of inactivity before data is transitioned to infrequent access storage. A value of -1 indicates that this rule is disabled. If both rules are enabled, the long-term threshold must be greater than the infrequent access threshold.
   * 
   * This parameter is required.
   * 
   * @example
   * 30
   */
  dayToLowFrequency?: number;
  /**
   * @remarks
   * The MaxCompute region ID. If omitted, the region in the request context is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The MaxCompute tenant ID. If omitted, the tenant in the request context is used.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      dayToLongTerm: 'dayToLongTerm',
      dayToLowFrequency: 'dayToLowFrequency',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dayToLongTerm: 'number',
      dayToLowFrequency: 'number',
      region: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

