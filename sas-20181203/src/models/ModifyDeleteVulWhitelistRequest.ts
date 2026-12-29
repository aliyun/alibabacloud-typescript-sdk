// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDeleteVulWhitelistRequest extends $dara.Model {
  /**
   * @remarks
   * The vulnerability whitelist entries to remove. The value of this parameter is in JSON format.
   * 
   * @example
   * "[{"Type":"sys","TargetInfo":"{\"type\":\"GroupId\",\"uuids\":[],\"groupIds\":[9273980]}","AliasName":"2021-09 Servicing Stack Update for Windows Server 2016 for x64-based Systems (KB5005698)","Id":2351979,"Reason":"c","Name":"5005698","id":2}]"
   */
  whitelist?: string;
  static names(): { [key: string]: string } {
    return {
      whitelist: 'Whitelist',
    };
  }

  static types(): { [key: string]: any } {
    return {
      whitelist: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

