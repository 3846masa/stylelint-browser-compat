/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          content-visibility: visible;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.content-visibility',
        '"content-visibility" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content-visibility',
      ),
    },
    {
      code: stripIndent`
        #id {
          content-visibility: visible;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.content-visibility.visible',
        '"visible" value specified as content-visibility',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content-visibility',
      ),
    },
  ],
});
