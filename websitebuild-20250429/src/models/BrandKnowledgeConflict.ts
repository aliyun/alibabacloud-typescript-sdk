// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeClaim } from "./BrandKnowledgeClaim";


export class BrandKnowledgeConflict extends $dara.Model {
  /**
   * @remarks
   * The statement in the first material.
   */
  a?: BrandKnowledgeClaim;
  /**
   * @remarks
   * The statement in the second material.
   */
  b?: BrandKnowledgeClaim;
  /**
   * @remarks
   * The conflicting item.
   * 
   * @example
   * Starting monthly price for the Standard Edition service
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      a: 'A',
      b: 'B',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      a: BrandKnowledgeClaim,
      b: BrandKnowledgeClaim,
      topic: 'string',
    };
  }

  validate() {
    if(this.a && typeof (this.a as any).validate === 'function') {
      (this.a as any).validate();
    }
    if(this.b && typeof (this.b as any).validate === 'function') {
      (this.b as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

