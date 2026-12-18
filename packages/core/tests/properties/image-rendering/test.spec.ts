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
          image-rendering: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.image-rendering',
        '"image-rendering" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering',
      ),
    },
    {
      code: stripIndent`
        #id {
          image-rendering: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.image-rendering.auto',
        '"auto" value specified as image-rendering',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering',
      ),
    },
  ],
});
