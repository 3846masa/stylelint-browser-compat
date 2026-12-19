/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 14',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image-source: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.border-image-source',
        '"border-image-source" property',
        'Chrome 14',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-source',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-image-source: none;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-image-source.none',
        '"none" value specified as border-image-source',
        'Chrome 14',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-source',
      ),
    },
  ],
});
