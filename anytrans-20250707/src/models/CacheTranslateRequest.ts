// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CacheTranslateRequest extends $dara.Model {
  model?: string;
  operation?: string;
  srcText?: string;
  tgtLang?: string;
  tgtText?: string;
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      model: 'model',
      operation: 'operation',
      srcText: 'srcText',
      tgtLang: 'tgtLang',
      tgtText: 'tgtText',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      model: 'string',
      operation: 'string',
      srcText: 'string',
      tgtLang: 'string',
      tgtText: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

