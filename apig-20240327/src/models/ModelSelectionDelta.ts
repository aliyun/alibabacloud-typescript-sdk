// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModelSelectionDelta extends $dara.Model {
  /**
   * @remarks
   * The actual source model IDs to add to the unique ModelAPI. Already selected IDs are not added again.
   */
  addModelCardIds?: string[];
  /**
   * @remarks
   * The model group IDs to add to the enabled scope. The models are enabled based on the current members of the group.
   */
  addModelGroupIds?: string[];
  /**
   * @remarks
   * The model IDs for which to disable direct invocation entry points. Other models can still use them as fallbacks or logical model targets.
   */
  closeModelCardIds?: string[];
  /**
   * @remarks
   * The actual source model IDs to remove from the unique ModelAPI. This does not delete the models from the source, and you cannot clear the API or remove fallback models that are still referenced by other entry points.
   */
  removeModelCardIds?: string[];
  /**
   * @remarks
   * The model group IDs to remove from the enabled scope. Models that are still included in other selections remain enabled.
   */
  removeModelGroupIds?: string[];
  static names(): { [key: string]: string } {
    return {
      addModelCardIds: 'addModelCardIds',
      addModelGroupIds: 'addModelGroupIds',
      closeModelCardIds: 'closeModelCardIds',
      removeModelCardIds: 'removeModelCardIds',
      removeModelGroupIds: 'removeModelGroupIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addModelCardIds: { 'type': 'array', 'itemType': 'string' },
      addModelGroupIds: { 'type': 'array', 'itemType': 'string' },
      closeModelCardIds: { 'type': 'array', 'itemType': 'string' },
      removeModelCardIds: { 'type': 'array', 'itemType': 'string' },
      removeModelGroupIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.addModelCardIds)) {
      $dara.Model.validateArray(this.addModelCardIds);
    }
    if(Array.isArray(this.addModelGroupIds)) {
      $dara.Model.validateArray(this.addModelGroupIds);
    }
    if(Array.isArray(this.closeModelCardIds)) {
      $dara.Model.validateArray(this.closeModelCardIds);
    }
    if(Array.isArray(this.removeModelCardIds)) {
      $dara.Model.validateArray(this.removeModelCardIds);
    }
    if(Array.isArray(this.removeModelGroupIds)) {
      $dara.Model.validateArray(this.removeModelGroupIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

