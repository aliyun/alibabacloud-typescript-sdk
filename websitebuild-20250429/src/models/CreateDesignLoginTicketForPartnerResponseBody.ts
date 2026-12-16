// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDesignLoginTicketForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The complete HTTPS password-free login URL of the designer workbench, which includes a short-term ticket. This URL is used for direct browser redirection. Do not record the original URL in logs.
   * 
   * @example
   * https://workbench.example.com/wxz/launch?website_ticket=demo-only-design-ticket&siteId=WS20261218000000000001
   */
  loginUrl?: string;
  static names(): { [key: string]: string } {
    return {
      loginUrl: 'LoginUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loginUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDesignLoginTicketForPartnerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The short-term password-free login information for the designer returned when the link is successfully issued.
   */
  module?: CreateDesignLoginTicketForPartnerResponseBodyModule;
  /**
   * @remarks
   * The unique identifier of the current OpenAPI request. This ID is used for log troubleshooting and joint debugging.
   * 
   * @example
   * 4F795B1E-6214-4B2F-8D98-308C1CD0A6DA
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      module: 'Module',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      module: CreateDesignLoginTicketForPartnerResponseBodyModule,
      requestId: 'string',
    };
  }

  validate() {
    if(this.module && typeof (this.module as any).validate === 'function') {
      (this.module as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

