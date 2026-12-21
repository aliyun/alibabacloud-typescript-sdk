// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataPricingPerMillionTokensValue extends $dara.Model {
  /**
   * @remarks
   * The input pricing for cache misses.
   * 
   * @example
   * 10
   */
  input?: number;
  /**
   * @remarks
   * The output pricing.
   * 
   * @example
   * 30
   */
  output?: number;
  /**
   * @remarks
   * The input pricing for cache hits.
   * 
   * @example
   * 0.5
   */
  cachedInput?: number;
  static names(): { [key: string]: string } {
    return {
      input: 'input',
      output: 'output',
      cachedInput: 'cachedInput',
    };
  }

  static types(): { [key: string]: any } {
    return {
      input: 'number',
      output: 'number',
      cachedInput: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

