// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataPricingPerMillionTokensValue extends $dara.Model {
  /**
   * @remarks
   * The input tokens with a cache miss.
   * 
   * @example
   * 10
   */
  input?: number;
  /**
   * @remarks
   * The credits unit price per million output tokens.
   * 
   * @example
   * 30
   */
  output?: number;
  /**
   * @remarks
   * The input tokens with a cache hit.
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

