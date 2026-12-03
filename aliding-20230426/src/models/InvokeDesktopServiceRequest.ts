// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InvokeDesktopServiceRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  accountId?: string;
  contentType?: string;
  headerJson?: string;
  host?: string;
  method?: string;
  paramJson?: string;
  path?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  sandboxId?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
      contentType: 'contentType',
      headerJson: 'headerJson',
      host: 'host',
      method: 'method',
      paramJson: 'paramJson',
      path: 'path',
      sandboxId: 'sandboxId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      contentType: 'string',
      headerJson: 'string',
      host: 'string',
      method: 'string',
      paramJson: 'string',
      path: 'string',
      sandboxId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

