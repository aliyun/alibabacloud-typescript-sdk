// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSnapshotRepoRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. The client generates the token. The token must be unique across different requests and can be up to 64 ASCII characters in length.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3FF****
   */
  clientToken?: string;
  /**
   * @remarks
   * The referenced instance ID. For more information about the parameter, see [ListSnapshotReposByInstanceId](https://help.aliyun.com/document_detail/178513.html).
   * 
   * This parameter is required.
   * 
   * @example
   * es-cn-n6w1rux8i000w****
   */
  repoPath?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'clientToken',
      repoPath: 'repoPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      repoPath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

