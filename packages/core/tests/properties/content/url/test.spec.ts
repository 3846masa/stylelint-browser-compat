import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.content'] }, browserslist: 'ie 7' }],
  reject: [
    {
      code: stripIndent`
        #id {
          content: url;
        }
      `,
      column: 12,
      endColumn: 15,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.content.url',
        '"url" value specified as content',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/url_function',
      ),
    },
  ],
});
