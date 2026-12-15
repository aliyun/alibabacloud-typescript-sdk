// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IngestProcessorConfiguration extends $dara.Model {
  /**
   * @remarks
   * The behavior when SPL processing fails. Valid values:
   * - drop: Discards the raw data.
   * - keep: Retains the raw data.
   * 
   * @example
   * keep
   */
  parseFail?: string;
  /**
   * @remarks
   * The SPL statement.
   * 
   * This parameter is required.
   * 
   * @example
   * * | project content
   */
  spl?: string;
  static names(): { [key: string]: string } {
    return {
      parseFail: 'parseFail',
      spl: 'spl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parseFail: 'string',
      spl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

