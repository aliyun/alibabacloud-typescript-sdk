// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckDomainRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name.
   * 
   * This parameter is required.
   * 
   * @example
   * test**.xin
   */
  domainName?: string;
  /**
   * @remarks
   * The operation command. Valid values:
   * - **create**: Registration.
   * - **renew**: Renewal.
   * - **transfer**: Transfer-in.
   * - **restore**: Redemption.
   * 
   * @example
   * create
   */
  feeCommand?: string;
  /**
   * @remarks
   * The currency type. Valid value: **USD** (US dollar).
   * 
   * @example
   * USD
   */
  feeCurrency?: string;
  /**
   * @remarks
   * The purchase period in **years**. Valid values: **1** to **10**.
   * 
   * @example
   * 1
   */
  feePeriod?: number;
  /**
   * @remarks
   * The language of the error message returned by the operation. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      feeCommand: 'FeeCommand',
      feeCurrency: 'FeeCurrency',
      feePeriod: 'FeePeriod',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      feeCommand: 'string',
      feeCurrency: 'string',
      feePeriod: 'number',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

