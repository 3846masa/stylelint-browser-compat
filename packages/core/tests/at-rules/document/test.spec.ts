/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 61',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @document url("https://www.example.com/") {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 10,
      message: messages.partiallySupported(
        'at-rules.document',
        '"@document" at rules',
        'Firefox 61',
        'Only supports an empty <code>url-prefix()</code> value, which is supported due to its <a href="https://css-tricks.com/snippets/css/css-hacks-targeting-firefox/">use in Firefox browser detection</a>. Still supported in user stylesheets.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@document',
      ),
    },
  ],
});
