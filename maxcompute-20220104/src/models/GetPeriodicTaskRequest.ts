// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPeriodicTaskRequest extends $dara.Model {
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      schema: 'schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

