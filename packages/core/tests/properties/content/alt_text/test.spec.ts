/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.content'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          content: url(image.png) / "alt";
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.content.alt_text',
        'Alternative text for content',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content',
      ),
    },
  ],
});
