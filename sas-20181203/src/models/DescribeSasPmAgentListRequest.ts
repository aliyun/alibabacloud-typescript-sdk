// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasPmAgentListRequest extends $dara.Model {
  /**
   * @remarks
   * Sets the language type for requests and received messages. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The UUIDs of the servers to query. Separate multiple UUIDs with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * inet-cb7ae5ee-b2bc-4581-b616-62495f5d****,inet-37cf0e4f-55cc-4b84-8073-b348b4b4****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

