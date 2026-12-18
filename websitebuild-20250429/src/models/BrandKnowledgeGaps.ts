// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeConflict } from "./BrandKnowledgeConflict";
import { BrandKnowledgeMissing } from "./BrandKnowledgeMissing";


export class BrandKnowledgeGaps extends $dara.Model {
  /**
   * @remarks
   * The material conflicts.
   */
  conflicts?: BrandKnowledgeConflict[];
  /**
   * @remarks
   * The missing materials.
   */
  missing?: BrandKnowledgeMissing[];
  static names(): { [key: string]: string } {
    return {
      conflicts: 'Conflicts',
      missing: 'Missing',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conflicts: { 'type': 'array', 'itemType': BrandKnowledgeConflict },
      missing: { 'type': 'array', 'itemType': BrandKnowledgeMissing },
    };
  }

  validate() {
    if(Array.isArray(this.conflicts)) {
      $dara.Model.validateArray(this.conflicts);
    }
    if(Array.isArray(this.missing)) {
      $dara.Model.validateArray(this.missing);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

