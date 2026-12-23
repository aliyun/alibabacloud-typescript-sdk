// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHoneypotRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the honeypot image.
   * > You can obtain this value from the **HoneypotImageId** field returned by the [ListAvailableHoneypot](~~ListAvailableHoneypot~~) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * sha256:ebc4c102ac407d53733c2373e8888a733ddce86f163ccbe7492ae1cbf26****
   */
  honeypotImageId?: string;
  /**
   * @remarks
   * The name of the honeypot image.
   * > You can obtain this value from the **HoneypotImageName** field returned by the [ListAvailableHoneypot](~~ListAvailableHoneypot~~) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * HoneyPotImageName
   */
  honeypotImageName?: string;
  /**
   * @remarks
   * The custom name of the honeypot.
   * 
   * This parameter is required.
   * 
   * @example
   * ruoyi
   */
  honeypotName?: string;
  /**
   * @remarks
   * The custom configurations of the honeypot. The value is in JSON format and includes the following fields:
   * 
   * - **trojan_git**: the Git countermeasure. Valid values:
   *     -   **zip**: Git source code package
   *     -  **web**: .git folder leak
   *     -  **close**: shutdown
   * - **trojan_git_addr**: the endpoint for the Git countermeasure
   * - **trojan_git.zip**: the trojan package for the Git countermeasure
   * - **burp**: the Burp countermeasure. Valid values:
   *      - **open**: enabled
   *     - **close**: shutdown
   * - **portrait_option**: the tracing configuration. Valid values:
   *     - **false**: disabled
   *     - **true**: enabled
   * 
   * @example
   * {\"trojan_git\":\"close\",\"burp\":\"close\",\"portrait_option\":\"false\"}
   */
  meta?: string;
  /**
   * @remarks
   * The ID of the honeypot management node.
   * > You can call the [ListHoneypotNode](~~ListHoneypotNode~~) operation to obtain this value.
   * 
   * This parameter is required.
   * 
   * @example
   * a882e590-b87b-45a6-87b9-d0a3e5a0****
   */
  nodeId?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      honeypotImageId: 'HoneypotImageId',
      honeypotImageName: 'HoneypotImageName',
      honeypotName: 'HoneypotName',
      meta: 'Meta',
      nodeId: 'NodeId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      honeypotImageId: 'string',
      honeypotImageName: 'string',
      honeypotName: 'string',
      meta: 'string',
      nodeId: 'string',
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

