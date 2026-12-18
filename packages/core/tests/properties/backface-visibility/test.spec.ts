/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          backface-visibility: visible;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.backface-visibility',
        '"backface-visibility" property',
        'Chrome 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backface-visibility',
      ),
    },
    {
      code: stripIndent`
        #id {
          backface-visibility: visible;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.backface-visibility.visible',
        '"visible" value specified as backface-visibility',
        'Chrome 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backface-visibility',
      ),
    },
  ],
});
