import XCTest
import SwiftTreeSitter
import TreeSitterCrontab

final class TreeSitterCrontabTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_crontab())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Crontab grammar")
    }
}
