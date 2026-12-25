// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHoneypotProbeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language type for requests and responses. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the probe.
   * >You can call the [ListHoneypotProbe](~~ListHoneypotProbe~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * d6c1ebc9-a90d-4c9e-9490-328814d1ca00
   */
  probeId?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      probeId: 'ProbeId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      probeId: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

